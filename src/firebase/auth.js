import { USE_LOCAL_MOCK, db } from './config';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { mockCredentials } from '../../scripts/mockData';

export const loginCommittee = async (committee, email, password) => {
  if (USE_LOCAL_MOCK) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const user = mockCredentials.find(
      c => c.committee.toLowerCase() === committee.toLowerCase() && 
           c.email === email && 
           c.password === password
    );

    if (user) {
      const sessionData = {
        loggedIn: true,
        committee: user.committee,
        nation: user.nation,
        nationCode: user.nationCode,
        flagEmoji: user.flagEmoji,
        email: user.email,
        sessionTime: new Date().toISOString()
      };
      sessionStorage.setItem(`committee_session_${committee.toLowerCase()}`, JSON.stringify(sessionData));
      return sessionData;
    }
    throw new Error("Invalid credentials");
  } else {
    // Real Firestore logic
    const q = query(
      collection(db, 'committee_credentials'),
      where('committee', '==', committee.toUpperCase()),
      where('email', '==', email),
      where('password', '==', password)
    );
    
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const userData = querySnapshot.docs[0].data();
      const sessionData = {
        loggedIn: true,
        ...userData,
        sessionTime: new Date().toISOString()
      };
      sessionStorage.setItem(`committee_session_${committee.toLowerCase()}`, JSON.stringify(sessionData));
      return sessionData;
    }
    throw new Error("Invalid credentials");
  }
};

export const getSession = (committee) => {
  const data = sessionStorage.getItem(`committee_session_${committee.toLowerCase()}`);
  return data ? JSON.parse(data) : null;
};

export const logoutCommittee = (committee) => {
  sessionStorage.removeItem(`committee_session_${committee.toLowerCase()}`);
  window.location.href = `/committee/${committee.toLowerCase()}/login`;
};

// Admin Auth
export const loginAdmin = async (email, password) => {
  // Hardcoded as requested
  if (email === 'yds2026admin@nss.edu' && password === 'YDS@Admin2026#Secure') {
    sessionStorage.setItem('admin_session', JSON.stringify({ loggedIn: true, time: new Date().toISOString() }));
    return true;
  }
  throw new Error("Invalid admin credentials");
};

export const getAdminSession = () => {
  return sessionStorage.getItem('admin_session') ? true : false;
};

export const logoutAdmin = () => {
  sessionStorage.removeItem('admin_session');
  window.location.href = '/admin';
};
