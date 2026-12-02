import { useEffect } from 'react';

export default function AppThemeStyles() {
  useEffect(() => {
    document.documentElement.classList.toggle('dark', document.documentElement.classList.contains('dark'));
  }, []);

  return null;
}
