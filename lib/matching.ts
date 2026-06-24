import { User } from './mock-data';

export function generateCompatibilityScore(userA: User, userB: User): number {
  let score = 0;

  // Shared destinations (up to 40 points)
  const sharedDestinations = userA.destinations.filter(d => userB.destinations.includes(d));
  score += Math.min(sharedDestinations.length * 15, 40);

  // Travel style (up to 30 points)
  if (userA.travelStyle === userB.travelStyle) {
    score += 30;
  } else {
    // Some styles are somewhat compatible
    const compatibilityMap: Record<string, string[]> = {
      'Adventure': ['Cultural'],
      'Cultural': ['Adventure', 'Relax'],
      'Relax': ['Cultural'],
      'Party': ['Adventure']
    };
    if (compatibilityMap[userA.travelStyle]?.includes(userB.travelStyle)) {
      score += 15;
    }
  }

  // Personality tags (up to 30 points)
  const sharedPersonality = userA.personality.filter(p => userB.personality.includes(p));
  score += Math.min(sharedPersonality.length * 10, 30);

  // Normalize score between 0 and 100
  return Math.min(Math.max(Math.round(score), 0), 100);
}

export function getTopSharedTraits(userA: User, userB: User): string[] {
  const traits: string[] = [];
  
  if (userA.travelStyle === userB.travelStyle) {
    traits.push(userA.travelStyle);
  }

  const sharedDestinations = userA.destinations.filter(d => userB.destinations.includes(d));
  traits.push(...sharedDestinations);

  const sharedPersonality = userA.personality.filter(p => userB.personality.includes(p));
  traits.push(...sharedPersonality);

  return traits.slice(0, 3);
}
