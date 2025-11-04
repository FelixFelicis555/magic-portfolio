import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeSection: 'home',
  projects: [
    {
      id: 1,
      title: 'IntervueAI',
      description: 'Real-time mock interviews with AI, no forms or clicks just natural, personalized conversations.',
      image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=500&fit=crop',
      liveDemo: '#',
      details: '#'
    },
    {
      id: 2,
      title: 'Blendy',
      description: 'A social app where you can connect in real-time, log in with one click, share moments, posts instantly.',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&h=500&fit=crop',
      liveDemo: '#',
      details: '#'
    },
    {
      id: 3,
      title: 'WATCHit',
      description: 'A video streaming app made for easy, personal entertainment and everything you love to binge.',
      image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&h=500&fit=crop',
      liveDemo: '#',
      details: '#'
    }
  ],
  certificates: [
    { id: 1, title: 'Full Stack Development', issuer: 'Tech Academy', year: 2023 },
    { id: 2, title: 'React Advanced', issuer: 'Online Platform', year: 2023 },
    { id: 3, title: 'Cloud Computing', issuer: 'Cloud Institute', year: 2024 }
  ],
  techStack: [
    { id: 1, name: 'React', category: 'Frontend' },
    { id: 2, name: 'Node.js', category: 'Backend' },
    { id: 3, name: 'PostgreSQL', category: 'Database' },
    { id: 4, name: 'JavaScript', category: 'Language' },
    { id: 5, name: 'TypeScript', category: 'Language' },
    { id: 6, name: 'MongoDB', category: 'Database' }
  ]
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setActiveSection: (state, action) => {
      state.activeSection = action.payload;
    },
  },
});

export const { setActiveSection } = portfolioSlice.actions;
export default portfolioSlice.reducer;