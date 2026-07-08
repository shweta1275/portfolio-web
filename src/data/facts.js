export const facts = [
  "I dream of owning a Honda CB350 and riding it all the way to Ladakh someday.",
  "My typing speed hits 103 WPM on a good day. On a bad day, we don't talk about it.",
  "Full-time pop girlie: Olivia Rodrigo, Taylor Swift, The Weeknd, Billie Eilish, Gracie Abrams — artists almost my age, soundtracking my life.",
  "Weird hobby: I order an iced tea and an aglio e olio at every new place I go. Yes, there's a mental leaderboard.",
  "Current life goal: earn enough for a bike, then ride it to work or college — whichever lets me park it.",
  "Lived in Singapore for a while — still chasing that exact street food taste everywhere I go.",
  "Certified beach person. Mountains are nice to look at, beaches are where I actually relax.",
  "Huge fan of Europe — could wander a random old European city for days with no plan.",
  "I genuinely dislike cold weather... and yet I've never actually seen snow.",
  "If it's Asian food, I'm probably already considering ordering it.",
  "Ask me about road trip routes to Ladakh, I have opinions.",
]

export function getRandomFact(excludeIndex) {
  let i = Math.floor(Math.random() * facts.length)
  if (facts.length > 1) {
    while (i === excludeIndex) {
      i = Math.floor(Math.random() * facts.length)
    }
  }
  return { index: i, text: facts[i] }
}
