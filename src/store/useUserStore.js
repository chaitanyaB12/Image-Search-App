import { create } from 'zustand';

const colors = ['red', 'blue', 'green', 'purple', 'pink', 'yellow', 'cyan'];
const adjectives = ['Happy', 'Swift', 'Bright', 'Bold', 'Smart', 'Cool', 'Clever'];
const animals = ['Fox', 'Eagle', 'Tiger', 'Lion', 'Panda', 'Wolf', 'Bear'];

const generateUser = () => {
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const animal = animals[Math.floor(Math.random() * animals.length)];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const id = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  return {
    id,
    name: `${adjective}${animal}`,
    color: `bg-${color}-100 text-${color}-800`,
    borderColor: `border-${color}-300`,
  };
};

export const useUserStore = create((set) => ({
  user: null,
  initUser: () => {
    const user = generateUser();
    set({ user });
    localStorage.setItem('user', JSON.stringify(user));
  },
  loadUser: () => {
    const saved = localStorage.getItem('user');
    if (saved) {
      set({ user: JSON.parse(saved) });
    } else {
      const user = generateUser();
      set({ user });
      localStorage.setItem('user', JSON.stringify(user));
    }
  },
}));