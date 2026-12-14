export type Photograph = {
  file: string
  title: string
  alt: string
}

export const site = {
  name: 'Fieldwork',
  adminEmail: 'admin@example.com',
  objective:
    'Fieldwork is a simple place to organize and share photographs. It brings separate collections together in a single archive so visitors can find and browse each project at their own pace.',
}

function photograph(file: string, title: string, alt: string): Photograph {
  return { file, title, alt }
}

export const homes = [
  photograph('houses-1.webp', 'Colonial Residence', 'A white colonial house with black shutters and a path across the front lawn'),
  photograph('houses-2.webp', 'Craftsman Bungalow', 'A craftsman bungalow with a covered porch set back from a garden path'),
  photograph('houses-3.webp', 'Contemporary Retreat', 'A contemporary house with dark siding and warm cedar finishes'),
]

export const projects = [
  {
    id: 'project1',
    title: 'Project1',
    subject: 'Roses',
    description: 'Four studies in bloom, from soft garden pinks to deep crimson petals.',
    photos: [
      photograph('roses-1.webp', 'Garden Pink', 'Dusty pink garden roses in bloom'),
      photograph('roses-2.webp', 'Deep Crimson', 'Red roses with layers of tightly curled petals'),
      photograph('roses-3.webp', 'Soft Ivory', 'Creamy white roses against dark green foliage'),
      photograph('roses-4.webp', 'Apricot Petals', 'Peach and apricot roses in gentle daylight'),
    ],
  },
  {
    id: 'project2',
    title: 'Project2',
    subject: 'Cats',
    description: 'Four quiet portraits of cats making themselves at home.',
    photos: [
      photograph('cats-1.webp', 'Window Seat', 'An orange tabby cat resting near a sunlit window'),
      photograph('cats-2.webp', 'Still Moment', 'A gray cat with amber eyes sitting on linen'),
      photograph('cats-3.webp', 'Afternoon Stretch', 'A black and white cat on a pale chair'),
      photograph('cats-4.webp', 'Soft Landing', 'A long-haired cream cat reclining on a blanket'),
    ],
  },
  {
    id: 'project3',
    title: 'Project3',
    subject: 'Cupcakes',
    description: 'Four bakery favorites, photographed in soft light and finished with buttercream.',
    photos: [
      photograph('cupcakes-1.webp', 'Classic Vanilla', 'Vanilla cupcakes topped with swirls of pale buttercream'),
      photograph('cupcakes-2.webp', 'Chocolate Curls', 'Chocolate cupcakes topped with curled chocolate shavings'),
      photograph('cupcakes-3.webp', 'Candied Lemon', 'Lemon cupcakes topped with pale frosting and candied lemon'),
      photograph('cupcakes-4.webp', 'Strawberry Frosting', 'Pink-frosted cupcakes with fresh strawberries'),
    ],
  },
]
