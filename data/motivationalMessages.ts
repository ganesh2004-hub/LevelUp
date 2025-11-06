export const MOTIVATIONAL_MESSAGES = {
  taskComplete: [
    "Another quest conquered! Your power grows!",
    "Well done, Hunter! The shadows tremble before you.",
    "Your dedication is legendary!",
    "Every task brings you closer to greatness!",
    "Keep pushing forward! Victory awaits!",
    "Impressive work! Your journey continues!",
    "The path of a true Hunter! Keep going!",
    "Your strength is undeniable!",
  ],
  levelUp: [
    "Your power grows stronger, Hunter!",
    "A new threshold has been crossed!",
    "You've transcended to a new level!",
    "Your potential knows no bounds!",
    "The Hunter rises to new heights!",
    "Power surges through you!",
  ],
  streak: [
    "Your consistency is your greatest weapon!",
    "Day after day, you prove your worth!",
    "The daily grind makes legends!",
    "Your discipline is unmatched!",
    "Keep this momentum! Greatness awaits!",
  ],
  rankUp: [
    "You've climbed the ranks! Elite status achieved!",
    "Your position among Hunters has risen!",
    "New heights unlocked! Keep climbing!",
    "The leaderboard recognizes your power!",
  ],
  weeklyReset: [
    "A new week begins... your journey continues.",
    "Fresh challenges await, Hunter.",
    "The weekly hunt begins anew!",
    "Another week, another chance for glory!",
  ],
};

export function getRandomMessage(category: keyof typeof MOTIVATIONAL_MESSAGES): string {
  const messages = MOTIVATIONAL_MESSAGES[category];
  return messages[Math.floor(Math.random() * messages.length)];
}

export function getMotivationalMessage(
  context: 'taskComplete' | 'levelUp' | 'streak' | 'rankUp'
): string {
  return getRandomMessage(context);
}
