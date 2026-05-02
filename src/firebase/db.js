import { USE_LOCAL_MOCK, db } from './config';
import { collection, doc, getDoc, getDocs, updateDoc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { mockCredentials, mockContent, mockVotingStatus, mockVotes } from '../../scripts/mockData';

const normalizeCommitteeKey = (committee) => String(committee || '').trim().toUpperCase();
const MOCK_DB_STORAGE_KEY = 'yds_mock_db_v1';
const SCORE_NATIONS = [
  'India', 'China', 'United States', 'Germany', 'France', 'Japan', 'Canada', 'United Kingdom', 'Italy', 'Russia',
  'Australia', 'Brazil', 'Spain', 'Mexico', 'South Korea', 'Saudi Arabia', 'Indonesia', 'Netherlands', 'Turkey', 'Poland'
];

const normalizeScoreValue = (value) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 0;
  return Math.max(0, Math.min(200, parsed));
};

const normalizeScoreboardData = (data = {}) => {
  const base = getDefaultCommitteeScoreboard();
  const incomingScores = data?.scores || {};
  const mergedScores = { ...base.scores };

  for (const nation of SCORE_NATIONS) {
    const row = incomingScores[nation];
    if (row && typeof row === 'object') {
      mergedScores[nation] = {
        score: normalizeScoreValue(row.score),
        rank: 0,
        badge: typeof row.badge === 'string' ? row.badge : ''
      };
    }
  }

  return {
    ...base,
    ...data,
    scores: mergedScores,
    visible: Boolean(data?.visible)
  };
};

const getDefaultCommitteeScoreboard = () => ({
  scores: SCORE_NATIONS.reduce((acc, nation) => {
    acc[nation] = { score: 0, rank: 0, badge: '' };
    return acc;
  }, {}),
  visible: false,
  lastUpdated: null
});

const getDefaultScoreboards = () => ({
  UNGA: getDefaultCommitteeScoreboard(),
  UNHRC: getDefaultCommitteeScoreboard(),
  WHO: getDefaultCommitteeScoreboard(),
  ECOSOC: getDefaultCommitteeScoreboard()
});

const normalizeCommitteeContent = (content = {}) => {
  const day1FromLegacy = {
    sessionName: content.agendaSession || 'SESSION 1',
    topic: content.agendaTopic || '',
    theme: content.agendaTheme || ''
  };

  const day1 = Array.isArray(content?.agendaByDay?.day1) && content.agendaByDay.day1.length
    ? content.agendaByDay.day1
    : [day1FromLegacy];

  const day2 = Array.isArray(content?.agendaByDay?.day2) ? content.agendaByDay.day2 : [];

  return {
    ...content,
    agendaByDay: {
      day1: day1.map((s) => ({
        sessionName: s?.sessionName || 'SESSION',
        topic: s?.topic || '',
        theme: s?.theme || ''
      })),
      day2: day2.map((s) => ({
        sessionName: s?.sessionName || 'SESSION',
        topic: s?.topic || '',
        theme: s?.theme || ''
      }))
    }
  };
};

const getDefaultMockState = () => ({
  content: { ...mockContent },
  votingStatus: { ...mockVotingStatus },
  votes: { ...mockVotes },
  scoreboards: getDefaultScoreboards()
});

const readMockState = () => {
  if (typeof window === 'undefined') return getDefaultMockState();
  try {
    const raw = localStorage.getItem(MOCK_DB_STORAGE_KEY);
    if (!raw) return getDefaultMockState();
    const parsed = JSON.parse(raw);
    return {
      content: { ...mockContent, ...(parsed.content || {}) },
      votingStatus: { ...mockVotingStatus, ...(parsed.votingStatus || {}) },
      votes: { ...mockVotes, ...(parsed.votes || {}) },
      scoreboards: { ...getDefaultScoreboards(), ...(parsed.scoreboards || {}) }
    };
  } catch {
    return getDefaultMockState();
  }
};

const writeMockState = (nextState) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(MOCK_DB_STORAGE_KEY, JSON.stringify(nextState));
};

// --- MOCK STATE ---
let {
  content: localContent,
  votingStatus: localVotingStatus,
  votes: localVotes,
  scoreboards: localScoreboards
} = readMockState();

const syncMockStateFromStorage = () => {
  const state = readMockState();
  localContent = state.content;
  localVotingStatus = state.votingStatus;
  localVotes = state.votes;
  localScoreboards = state.scoreboards || getDefaultScoreboards();
};

const persistMockState = () => {
  writeMockState({
    content: localContent,
    votingStatus: localVotingStatus,
    votes: localVotes,
    scoreboards: localScoreboards
  });
};

// We simulate onSnapshot for local data using a simple event emitter pattern
const listeners = {
  votingStatus: [],
  votes: [],
  content: [],
  scoreboards: []
};

const notifyListeners = (type, committee) => {
  listeners[type].forEach(l => {
    if (l.committee === committee || !l.committee) l.callback();
  });
};

// --- API ---

export const subscribeToVotingStatus = (committee, callback) => {
  const committeeKey = normalizeCommitteeKey(committee);
  if (USE_LOCAL_MOCK) {
    syncMockStateFromStorage();
    const listener = { committee: committeeKey, callback: () => callback(localVotingStatus[committeeKey]) };
    listeners.votingStatus.push(listener);
    callback(localVotingStatus[committeeKey]);

    const handleStorage = (event) => {
      if (event.key !== MOCK_DB_STORAGE_KEY) return;
      syncMockStateFromStorage();
      callback(localVotingStatus[committeeKey] || { locked: true, agenda: '' });
    };

    window.addEventListener('storage', handleStorage);

    return () => {
      listeners.votingStatus = listeners.votingStatus.filter(l => l !== listener);
      window.removeEventListener('storage', handleStorage);
    };
  } else {
    return onSnapshot(doc(db, 'voting_status', committeeKey), (docSnap) => {
      if (docSnap.exists()) callback(docSnap.data());
      else callback({ locked: true, agenda: '' });
    });
  }
};

export const subscribeToVotes = (committee, callback) => {
  const committeeKey = normalizeCommitteeKey(committee);
  if (USE_LOCAL_MOCK) {
    syncMockStateFromStorage();
    const listener = { committee: committeeKey, callback: () => callback(localVotes[committeeKey] || {}) };
    listeners.votes.push(listener);
    callback(localVotes[committeeKey] || {});

    const handleStorage = (event) => {
      if (event.key !== MOCK_DB_STORAGE_KEY) return;
      syncMockStateFromStorage();
      callback(localVotes[committeeKey] || {});
    };

    window.addEventListener('storage', handleStorage);

    return () => {
      listeners.votes = listeners.votes.filter(l => l !== listener);
      window.removeEventListener('storage', handleStorage);
    };
  } else {
    return onSnapshot(doc(db, 'votes', committeeKey), (docSnap) => {
      if (docSnap.exists()) callback(docSnap.data());
      else callback({});
    });
  }
};

export const submitVote = async (committee, nation, voteData) => {
  const committeeKey = normalizeCommitteeKey(committee);
  if (USE_LOCAL_MOCK) {
    syncMockStateFromStorage();
    if (!localVotes[committeeKey]) localVotes[committeeKey] = {};
    localVotes[committeeKey][nation] = voteData;
    persistMockState();
    notifyListeners('votes', committeeKey);
  } else {
    // Real firestore logic - using a single document per committee with map fields for simplicity
    const committeeRef = doc(db, 'votes', committeeKey);
    const docSnap = await getDoc(committeeRef);
    if (!docSnap.exists()) {
      await setDoc(committeeRef, { [nation]: voteData });
    } else {
      await updateDoc(committeeRef, { [nation]: voteData });
    }
  }
};

export const getCommitteeContent = async (committee) => {
  const committeeKey = normalizeCommitteeKey(committee);
  if (USE_LOCAL_MOCK) {
    syncMockStateFromStorage();
    return normalizeCommitteeContent(localContent[committeeKey]);
  } else {
    const docSnap = await getDoc(doc(db, 'committee_content', committeeKey));
    return docSnap.exists() ? normalizeCommitteeContent(docSnap.data()) : null;
  }
};

export const updateCommitteeContent = async (committee, updates) => {
  const committeeKey = normalizeCommitteeKey(committee);
  const nextContent = normalizeCommitteeContent(updates);

  if (USE_LOCAL_MOCK) {
    syncMockStateFromStorage();
    localContent[committeeKey] = nextContent;
    persistMockState();
    notifyListeners('content', committeeKey);
  } else {
    await setDoc(doc(db, 'committee_content', committeeKey), nextContent, { merge: true });
  }
};

// Admin specific calls
export const updateVotingConfig = async (committee, updates) => {
  const committeeKey = normalizeCommitteeKey(committee);
  if (USE_LOCAL_MOCK) {
    syncMockStateFromStorage();
    if (!localVotingStatus[committeeKey]) localVotingStatus[committeeKey] = { locked: true, agenda: '' };
    localVotingStatus[committeeKey] = {
      ...localVotingStatus[committeeKey],
      ...updates
    };
    persistMockState();
    notifyListeners('votingStatus', committeeKey);
  } else {
    const votingStatusRef = doc(db, 'voting_status', committeeKey);
    try {
      await updateDoc(votingStatusRef, updates);
    } catch (error) {
      // If the document doesn't exist yet, create it without losing existing fields.
      await setDoc(votingStatusRef, updates, { merge: true });
    }
  }
};

export const updateVotingStatus = async (committee, locked) => {
  return updateVotingConfig(committee, { locked });
};

export const resetVotes = async (committee) => {
  const committeeKey = normalizeCommitteeKey(committee);
  if (USE_LOCAL_MOCK) {
    syncMockStateFromStorage();
    localVotes[committeeKey] = {};
    persistMockState();
    notifyListeners('votes', committeeKey);
  } else {
    await setDoc(doc(db, 'votes', committeeKey), {});
  }
};

export const getAllCredentials = async () => {
  if (USE_LOCAL_MOCK) {
    return mockCredentials;
  } else {
    const snap = await getDocs(collection(db, 'committee_credentials'));
    return snap.docs.map(d => d.data());
  }
};

export const subscribeToScoreboard = (committee, callback) => {
  const committeeKey = normalizeCommitteeKey(committee);

  if (USE_LOCAL_MOCK) {
    syncMockStateFromStorage();
    if (!localScoreboards[committeeKey]) localScoreboards[committeeKey] = getDefaultCommitteeScoreboard();

    const listener = {
      committee: committeeKey,
      callback: () => callback(localScoreboards[committeeKey])
    };
    listeners.scoreboards.push(listener);
    callback(normalizeScoreboardData(localScoreboards[committeeKey]));

    const handleStorage = (event) => {
      if (event.key !== MOCK_DB_STORAGE_KEY) return;
      syncMockStateFromStorage();
      callback(normalizeScoreboardData(localScoreboards[committeeKey] || getDefaultCommitteeScoreboard()));
    };

    window.addEventListener('storage', handleStorage);
    return () => {
      listeners.scoreboards = listeners.scoreboards.filter((l) => l !== listener);
      window.removeEventListener('storage', handleStorage);
    };
  }

  return onSnapshot(doc(db, 'scoreboards', committeeKey), async (docSnap) => {
    if (!docSnap.exists()) {
      callback(getDefaultCommitteeScoreboard());
      return;
    }
    callback(normalizeScoreboardData(docSnap.data()));
  });
};

export const updateScoreboard = async (committee, partial) => {
  const committeeKey = normalizeCommitteeKey(committee);

  if (USE_LOCAL_MOCK) {
    syncMockStateFromStorage();
    const current = normalizeScoreboardData(localScoreboards[committeeKey] || getDefaultCommitteeScoreboard());
    const nextScores = partial?.scores
      ? normalizeScoreboardData({ scores: partial.scores }).scores
      : current.scores;
    localScoreboards[committeeKey] = {
      ...current,
      ...partial,
      scores: nextScores,
      lastUpdated: new Date().toISOString()
    };
    persistMockState();
    notifyListeners('scoreboards', committeeKey);
    return;
  }

  const scoreboardRef = doc(db, 'scoreboards', committeeKey);
  const payload = {
    ...partial,
    lastUpdated: serverTimestamp()
  };
  try {
    await updateDoc(scoreboardRef, payload);
  } catch (error) {
    await setDoc(scoreboardRef, payload, { merge: true });
  }
};

export const updateScoreboardNation = async (committee, nation, updates) => {
  const committeeKey = normalizeCommitteeKey(committee);
  if (USE_LOCAL_MOCK) {
    syncMockStateFromStorage();
    if (!localScoreboards[committeeKey]) localScoreboards[committeeKey] = getDefaultCommitteeScoreboard();
    if (!localScoreboards[committeeKey].scores) localScoreboards[committeeKey].scores = {};
    localScoreboards[committeeKey].scores[nation] = {
      ...(localScoreboards[committeeKey].scores[nation] || { score: 0, rank: 0, badge: '' }),
      ...updates,
      score: normalizeScoreValue(updates?.score),
      rank: 0
    };
    localScoreboards[committeeKey].lastUpdated = new Date().toISOString();
    persistMockState();
    notifyListeners('scoreboards', committeeKey);
    return;
  }

  await updateScoreboard(committeeKey, {
    [`scores.${nation}`]: updates
  });
};

export const resetScoreboard = async (committee) => {
  const committeeKey = normalizeCommitteeKey(committee);
  await updateScoreboard(committeeKey, {
    scores: getDefaultCommitteeScoreboard().scores
  });
};

// --- SEED FUNCTION ---
export const seedFirestore = async () => {
  if (USE_LOCAL_MOCK) {
    alert("Cannot seed Firestore in Mock Mode. Please add Firebase config to .env first.");
    return;
  }
  
  try {
    // Seed Credentials
    for (const cred of mockCredentials) {
      await setDoc(doc(db, 'committee_credentials', cred.email), cred);
    }
    
    // Seed Content
    for (const [committee, content] of Object.entries(mockContent)) {
      await setDoc(doc(db, 'committee_content', committee), content);
    }
    
    // Seed Voting Status
    for (const [committee, status] of Object.entries(mockVotingStatus)) {
      await setDoc(doc(db, 'voting_status', committee), status);
    }
    
    // Seed empty votes map
    for (const committee of Object.keys(mockVotes)) {
      await setDoc(doc(db, 'votes', committee), {});
    }

    // Seed scoreboards
    const scoreboards = getDefaultScoreboards();
    for (const [committee, board] of Object.entries(scoreboards)) {
      await setDoc(doc(db, 'scoreboards', committee), {
        ...board,
        lastUpdated: serverTimestamp()
      });
    }
    
    return true;
  } catch (error) {
    console.error("Error seeding Firestore:", error);
    throw error;
  }
};
