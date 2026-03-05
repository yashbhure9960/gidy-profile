// App.jsx
import { useState, useEffect } from 'react';
import ProfilePage from './pages/ProfilePage.jsx';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('gidy-theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gidy-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return <ProfilePage theme={theme} toggleTheme={toggleTheme} />;
}

export default App;
