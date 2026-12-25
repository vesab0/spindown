// One object per night. Listed in order, oldest first.
// `photos` are paths under /public (e.g. '/nights/night-1/01.jpg') — fill in after the night.
// `game` is optional; leave it out (or use `tba: true`) until the game is announced.
export const NIGHTS = [
  {
    number: 1,
    date: 'December 27, 2026 · Sunday',
    time: '19:00',
    venue: 'Prishtina Hackerspace',
    poster: '/nights/despelote-cover.jpg',
    game: {
      name: 'Despelote',
      steam: 'https://store.steampowered.com/app/2367820/despelote/',
      genres: ['Narrative', 'Adventure', 'Football'],
      description:
        'A first-person game about football and everyday life in Quito, Ecuador, in 2001, as the national team fights to qualify for its first ever World Cup. Kick a ball through the neighborhood streets, wander the city and soak up its people and stories.',
    },
    photos: [],
  },
]
