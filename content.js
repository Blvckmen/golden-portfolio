/* Golden Hour portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence. */
/* This is the only file you need to edit. Keep the quotes and commas where they are.
   Bram Solano is made up. The photos are real, and their photographers are listed in PHOTOS.md. */
window.PORTFOLIO = {
  /* Put a | where your name should break into lines. */
  name: 'Bram|Solano',
  intro: 'I photograph people and places outdoors, by whatever light turns up.',
  start: 'Start the day',

  /* Your photos, in any order: the site sorts them by time.
     time    when the photo belongs in the day, from 05:00 to 23:00. It sets the sun, the sky and the shadows.
             It doesn't have to be when you took it.
     place   optional, shown under the title.
     credit  only if somebody else took the photo. */
  photos: [
    { file: 'photos/beach.jpg', time: '05:50', title: 'Before anyone', place: 'Low tide', alt: 'A wide empty beach under a pale sky, with a village on the headland', credit: 'Neil Thomas' },
    { file: 'photos/sunrise.jpg', time: '06:25', title: 'Here it comes', place: 'Above the valley', alt: 'The sun rising over a dark ridge between tall pines', credit: 'Jordan McQueen' },
    { file: 'photos/falls.jpg', time: '07:20', title: 'Two miles from the car', place: 'The far side', alt: 'A waterfall beside a pointed green mountain', credit: 'v2osk' },
    { file: 'photos/valley.jpg', time: '08:40', title: 'Path, probably', place: 'Day two', alt: 'A green mountain valley with ferns along a narrow path', credit: 'Mathew MacQuarrie' },
    { file: 'photos/deer.jpg', time: '09:50', title: 'We both sat down', place: 'The meadow', alt: 'A young deer lying in the grass, looking at the camera', credit: 'Pedro Lastra' },
    { file: 'photos/cataract.jpg', time: '11:10', title: 'You hear it first', place: 'The long edge', alt: 'A very wide waterfall under blue sky and bright clouds', credit: 'Luis Poletti' },
    { file: 'photos/fjord.jpg', time: '12:30', title: 'Lunch', place: 'Six hundred metres up', alt: 'Walkers on a flat cliff top high above a blue fjord', credit: 'Oleksii Topolianskyi' },
    { file: 'photos/hartebeest.jpg', time: '14:00', title: 'Late for something', place: 'The plain', alt: 'A hartebeest running past grazing zebras', credit: 'Joel Herzog' },
    { file: 'photos/cove.jpg', time: '15:40', title: 'The whole crew got wet', place: 'North of town', alt: 'Pale cliffs and rock stacks in a deep green bay', credit: 'Joseph Barrientos' },
    { file: 'photos/coast.jpg', time: '17:20', title: 'Wait for it', place: 'The lay-by', alt: 'Low sun pouring through trees onto a rocky coast', credit: 'Michael Durana' },
    { file: 'photos/rainbow.jpg', time: '18:35', title: 'He did that by himself', place: 'Under the falls', alt: 'A person with raised arms under a huge waterfall and a rainbow', credit: 'Jared Erondu' },
    { file: 'photos/trees.jpg', time: '19:40', title: 'Last warm minute', place: 'The dry lake', alt: 'Bare tree trunks standing in orange dust and low sun', credit: 'Dikaseva' },
    { file: 'photos/rocks.jpg', time: '20:20', title: 'One more, then home', place: 'The gap', alt: 'Evening light between two tall sea rocks', credit: 'Kace Rodriguez' },
    { file: 'photos/torch.jpg', time: '22:20', title: 'Home', place: 'The bridge', alt: 'A person pointing a torch beam up into a starry purple sky', credit: 'Dino Reichmuth' }
  ],

  about: {
    title: 'Hello, I\u2019m Bram',
    text: ['I photograph weddings, walks and wide places. I like a forecast nobody else wants.', 'I\u2019ll scout your spot the day before, tell you when to stand where, and carry the umbrella.'],
    facts: { Based: 'Wherever the van is', Shoots: 'Weddings, travel, outdoor brands', Booking: 'Next summer' },
    email: 'bram@example.com',
    links: [{ name: 'Instagram', url: 'https://example.com' }]
  },

  /* A small "Design by Daniel Obeng" link in the menu. Change true to false to remove it. */
  credit: true
};
