// 20 Nations
const nations = [
  { name: 'India', code: 'IN', flag: '🇮🇳' },
  { name: 'China', code: 'CN', flag: '🇨🇳' },
  { name: 'United States', code: 'US', flag: '🇺🇸' },
  { name: 'Germany', code: 'DE', flag: '🇩🇪' },
  { name: 'France', code: 'FR', flag: '🇫🇷' },
  { name: 'Japan', code: 'JP', flag: '🇯🇵' },
  { name: 'Canada', code: 'CA', flag: '🇨🇦' },
  { name: 'United Kingdom', code: 'GB', flag: '🇬🇧' },
  { name: 'Italy', code: 'IT', flag: '🇮🇹' },
  { name: 'Russia', code: 'RU', flag: '🇷🇺' },
  { name: 'Australia', code: 'AU', flag: '🇦🇺' },
  { name: 'Brazil', code: 'BR', flag: '🇧🇷' },
  { name: 'Spain', code: 'ES', flag: '🇪🇸' },
  { name: 'Mexico', code: 'MX', flag: '🇲🇽' },
  { name: 'South Korea', code: 'KR', flag: '🇰🇷' },
  { name: 'Saudi Arabia', code: 'SA', flag: '🇸🇦' },
  { name: 'Indonesia', code: 'ID', flag: '🇮🇩' },
  { name: 'Netherlands', code: 'NL', flag: '🇳🇱' },
  { name: 'Turkey', code: 'TR', flag: '🇹🇷' },
  { name: 'Poland', code: 'PL', flag: '🇵🇱' }
];

export const mockCredentials = [];

// Generate exact credentials from the prompt
const generateCreds = (committee, emailBase, num, nation) => {
  const cName = nation.name.toLowerCase().replace(' ', '');
  let emailNation = cName;
  if (nation.name === 'United States') emailNation = 'us';
  if (nation.name === 'United Kingdom') emailNation = 'uk';
  
  return {
    committee,
    nation: nation.name,
    email: `${emailBase}${emailNation}${num}@gmail.com`,
    password: `${emailNation}${emailBase}${num}`,
    nationCode: nation.code,
    flagEmoji: nation.flag
  };
};

const whoNums = [198, 247, 314, 162, 266, 391, 428, 573, 617, 482, 539, 284, 731, 865, 193, 447, 628, 374, 519, 683];
const unhrcNums = [625, 318, 471, 584, 739, 256, 813, 492, 367, 641, 528, 174, 896, 253, 712, 389, 546, 427, 861, 293];
const ungaNums = [437, 582, 319, 761, 648, 293, 517, 834, 126, 473, 658, 391, 274, 845, 162, 739, 486, 327, 591, 248];
const ecosocNums = [574, 831, 267, 419, 753, 386, 642, 195, 528, 374, 817, 263, 941, 378, 715, 482, 639, 251, 864, 193];

nations.forEach((n, i) => {
  mockCredentials.push(generateCreds('WHO', 'who', whoNums[i], n));
  mockCredentials.push(generateCreds('UNHRC', 'unhrc', unhrcNums[i], n));
  mockCredentials.push(generateCreds('UNGA', 'unga', ungaNums[i], n));
  mockCredentials.push(generateCreds('ECOSOC', 'ecosoc', ecosocNums[i], n));
});

export const mockContent = {
  UNGA: {
    about: "The United Nations General Assembly is the principal deliberative body of the UN. It focuses on global policy-making, international cooperation, and collective security resolutions. As a delegate, you represent your nation's stance on international governance and world peace.",
    agendaSession: "SESSION 1",
    agendaTopic: "International AI Regulatory Framework",
    agendaTheme: "Artificial Intelligence"
  },
  UNHRC: {
    about: "The UN Human Rights Council promotes and protects human rights globally. It addresses violations, monitors situations, and recommends international action. Your role as a delegate is to advocate for the rights of all peoples and hold nations accountable.",
    agendaSession: "SESSION 1",
    agendaTopic: "AI Surveillance & Civil Liberties",
    agendaTheme: "Artificial Intelligence"
  },
  WHO: {
    about: "The World Health Organization is the UN's specialized agency for global health. It deals with health emergencies, policy frameworks, and equitable access to healthcare. As a delegate, you work to ensure health equity and international health cooperation.",
    agendaSession: "SESSION 1",
    agendaTopic: "AI Bias in Healthcare & Equitable Access",
    agendaTheme: "Artificial Intelligence"
  },
  ECOSOC: {
    about: "The Economic and Social Council coordinates the economic, social, and environmental work of the UN. It tackles inequality, sustainable development, and global funding. As a delegate, you shape policies that impact billions of lives through sustainable development frameworks.",
    agendaSession: "SESSION 1",
    agendaTopic: "AI-Driven Inequality & Workforce Disruption",
    agendaTheme: "Artificial Intelligence"
  }
};

export const mockVotingStatus = {
  UNGA: { locked: true, agenda: "International AI Regulatory Framework" },
  UNHRC: { locked: true, agenda: "AI Surveillance & Civil Liberties" },
  WHO: { locked: true, agenda: "AI Bias in Healthcare & Equitable Access" },
  ECOSOC: { locked: true, agenda: "AI-Driven Inequality & Workforce Disruption" }
};

export const mockVotes = {
  UNGA: {}, UNHRC: {}, WHO: {}, ECOSOC: {}
};
