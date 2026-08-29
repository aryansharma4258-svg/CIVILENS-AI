export function addXP(amount) {
  try {
    const current = getXP();
    const newXP = current + amount;
    localStorage.setItem('civiclens_xp', newXP.toString());
    return newXP;
  } catch (error) {
    console.error('Failed to add XP:', error);
    return getXP();
  }
}

export function getXP() {
  try {
    const data = localStorage.getItem('civiclens_xp');
    return data ? parseInt(data, 10) : 0;
  } catch (error) {
    return 0;
  }
}

export function getLevelInfo(xp) {
  if (xp >= 500) return { title: 'Civic Champion', min: 500, max: 1000, progress: Math.min(100, ((xp - 500) / 500) * 100) };
  if (xp >= 250) return { title: 'Civic Guardian', min: 250, max: 500, progress: ((xp - 250) / 250) * 100 };
  if (xp >= 100) return { title: 'Civic Scout', min: 100, max: 250, progress: ((xp - 100) / 150) * 100 };
  return { title: 'Civic Starter', min: 0, max: 100, progress: (xp / 100) * 100 };
}
