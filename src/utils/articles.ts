import type { Article } from '@/types';

export const articles: Article[] = [
  {
    id: 'easy-1',
    title: 'A Sunny Morning',
    difficulty: 'easy',
    text: 'The sun rises early in the sky. Birds sing in the green trees. A cool wind blows through the open window. I wake up and stretch my arms. Today is a good day to go outside. I put on my shoes and walk to the park. Children run and play with a ball. Dogs bark and chase each other. I sit on a bench and read a book. The warm sun makes me feel happy and calm.',
    wordCount: 82,
    charCount: 423,
  },
  {
    id: 'easy-2',
    title: 'My Best Friend',
    difficulty: 'easy',
    text: 'Tom is my best friend. We go to the same school every day. He likes to play soccer after class. I like to draw pictures with crayons. We share our lunch in the big yard. Tom always helps me with my math homework. I help him learn new words in English. On weekends, we ride bikes to the lake. We feed the ducks and watch the fish swim. True friends stay together through thick and thin.',
    wordCount: 85,
    charCount: 435,
  },
  {
    id: 'easy-3',
    title: 'The Little Garden',
    difficulty: 'easy',
    text: 'In my backyard, there is a small garden. I grow red roses and yellow daisies. My mom plants green beans and sweet tomatoes. Every morning, I water the plants with care. Butterflies fly from flower to flower. Bees buzz and collect sweet nectar. A little brown rabbit sometimes visits at dusk. We pick fresh vegetables for dinner. The garden smells nice after soft rain. Nature gives us beauty and good food to eat.',
    wordCount: 84,
    charCount: 437,
  },
  {
    id: 'medium-1',
    title: 'The Journey of a Book',
    difficulty: 'medium',
    text: 'Every book has a remarkable journey before it reaches our hands. It starts with a single idea in the mind of an author. Weeks and months pass as words fill blank pages, forming characters, plots, and worlds. Editors carefully review each sentence, polishing rough edges into smooth prose. Designers choose the perfect cover, selecting colors and fonts that capture the essence of the story. Printers run large machines, turning blank paper into hundreds of identical pages. Finally, the book travels to stores and libraries, waiting for a curious reader to open its cover and begin a new adventure.',
    wordCount: 112,
    charCount: 629,
  },
  {
    id: 'medium-2',
    title: 'The Mystery of the Ocean',
    difficulty: 'medium',
    text: 'The ocean covers more than seventy percent of our planet, yet we have explored less than five percent of its depths. Beneath the shimmering surface lies a world of wonder and mystery. Coral reefs bloom like underwater cities, housing thousands of colorful species. Schools of silver fish move in perfect harmony, creating patterns that dance through the blue water. In the deepest trenches, where sunlight never reaches, strange creatures glow with their own light. Scientists discover new species every year, reminding us how much there still is to learn about our magnificent blue planet.',
    wordCount: 109,
    charCount: 622,
  },
  {
    id: 'medium-3',
    title: 'The Art of Cooking',
    difficulty: 'medium',
    text: 'Cooking is both an art and a science that transforms simple ingredients into memorable meals. The process begins with selecting fresh, seasonal produce from the market. A chef must understand how flavors combine, how temperatures affect texture, and how timing can make or break a dish. The sizzle of garlic in olive oil releases aromatic compounds that fill the kitchen with warmth. Spices from distant lands add layers of complexity to humble vegetables. Patience is essential when simmering sauces or allowing dough to rise slowly. When every element comes together perfectly, the result is not just food—it is comfort, culture, and creativity served on a plate.',
    wordCount: 114,
    charCount: 661,
  },
  {
    id: 'hard-1',
    title: 'The Evolution of Technology',
    difficulty: 'hard',
    text: 'The exponential evolution of technology over the past century has fundamentally reshaped the fabric of human civilization. From the first vacuum tubes that occupied entire rooms to today\'s quantum processors that operate at the subatomic level, computing power has doubled approximately every two years in accordance with Moore\'s Law. This relentless progression has democratized information access, revolutionized communication, and automated countless industries. Artificial intelligence systems, once confined to the realm of science fiction, now diagnose diseases with superhuman accuracy, compose symphonies, and navigate autonomous vehicles through complex urban environments. As we stand on the precipice of the technological singularity, we must grapple with profound ethical questions regarding consciousness, privacy, and the very nature of what it means to be human in an increasingly algorithmic world.',
    wordCount: 145,
    charCount: 908,
  },
  {
    id: 'hard-2',
    title: 'The Symphony of Language',
    difficulty: 'hard',
    text: 'Language is the most sophisticated and nuanced tool humanity has ever developed—a symphony of syntax, semantics, and pragmatics that enables us to convey abstract thoughts, share complex emotions, and build collective knowledge across generations. Linguists estimate that approximately seven thousand distinct languages are currently spoken worldwide, each representing a unique worldview and cultural heritage. Morphological structures vary dramatically: polysynthetic languages can express entire sentences within single words, while analytic languages rely on word order and auxiliary particles. Phonetics explores the physical production of speech sounds, from the guttural clicks of Khoisan languages to the tonal contours of Mandarin Chinese. Through the intricate dance of phonemes, morphemes, and grammatical constructions, language transcends mere communication—it is the very architecture of thought itself.',
    wordCount: 143,
    charCount: 912,
  },
  {
    id: 'hard-3',
    title: 'The Cosmic Perspective',
    difficulty: 'hard',
    text: 'Contemplating the cosmos from our pale blue dot instills a profound sense of humility and wonder simultaneously. The observable universe spans approximately ninety-three billion light-years in diameter, containing at least two trillion galaxies, each harboring hundreds of billions of stars. Our sun, a rather unremarkable yellow dwarf, orbits the galactic center at 220 kilometers per second, completing one revolution every 230 million years. The elements constituting our bodies—carbon, nitrogen, oxygen, iron—were forged in the nuclear furnaces of dying stars that exploded billions of years ago. We are, in the most literal sense, made of stardust. Yet despite our infinitesimal scale within this vast cosmic landscape, humanity has managed to unravel the fundamental laws governing reality, from quantum mechanics to general relativity—a testament to the extraordinary power of curiosity and reason.',
    wordCount: 150,
    charCount: 938,
  },
];

export const getArticlesByDifficulty = (diff: Exclude<Article['difficulty'], 'custom'>) =>
  articles.filter(a => a.difficulty === diff);
