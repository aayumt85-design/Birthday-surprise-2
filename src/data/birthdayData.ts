export const BIRTHDAY_PERSON = {
  name: 'Dikshita zha',
  firstName: 'Dikshita',
  age: 16,
  createdBy: 'AAYUSH',
} as const;

export const GENERATED_ASSETS = {
  backdrop: '/src/assets/images/sweet_sixteen_backdrop_1798029045887.jpg',
  door: '/src/assets/images/magical_portal_door_1798029045758.jpg',
  chest: '/src/assets/images/enchanted_treasure_chest_1798029045527.jpg',
} as const;

export interface LevelInfo {
  id: number;
  title: string;
  shortTitle: string;
  subtitle: string;
}

export const LEVELS: LevelInfo[] = [
  { id: 1, title: 'Magical Welcome', shortTitle: 'Welcome', subtitle: 'Sweet 16 begins here' },
  { id: 2, title: 'The Magical Door', shortTitle: 'Door', subtitle: 'Unlock your surprise' },
  { id: 3, title: 'Gift Kingdom', shortTitle: 'Gifts', subtitle: 'Ten enchanted wishes' },
  { id: 4, title: 'Butterfly Challenge', shortTitle: 'Butterflies', subtitle: 'Catch floating whispers' },
  { id: 5, title: 'Balloon World', shortTitle: 'Balloons', subtitle: 'Pop words of light' },
  { id: 6, title: 'Star Collection', shortTitle: 'Stars', subtitle: 'Trace a constellation' },
  { id: 7, title: 'Treasure Chest', shortTitle: 'Treasure', subtitle: 'Thirty glowing keepsakes' },
  { id: 8, title: 'Birthday Cake', shortTitle: 'Cake', subtitle: 'Light all sixteen candles' },
  { id: 9, title: 'Secret Letter', shortTitle: 'Letter', subtitle: 'A note from AAYUSH' },
  { id: 10, title: 'Final Celebration', shortTitle: 'Finale', subtitle: 'Happy Sweet 16' },
];

export type BurstType =
  | 'hearts'
  | 'stars'
  | 'confetti'
  | 'sparkles'
  | 'petals'
  | 'bubbles'
  | 'goldRing'
  | 'butterflies'
  | 'glow'
  | 'firework';

export interface GiftItem {
  id: number;
  label: string;
  wish: string;
  title: string;
  boxFrom: string;
  boxTo: string;
  ribbon: string;
  effect: BurstType;
}

export const GIFT_ITEMS: GiftItem[] = [
  {
    id: 1,
    label: 'Gift 1',
    title: 'Endless Laughter',
    wish: 'May your 16th year overflow with the kind of laughter that makes your cheeks ache and your heart feel endlessly light, Dikshita zha.',
    boxFrom: '#f4a7b9',
    boxTo: '#c8557c',
    ribbon: '#f7dfa8',
    effect: 'hearts',
  },
  {
    id: 2,
    label: 'Gift 2',
    title: 'Quiet Confidence',
    wish: 'May you walk into every room knowing how brilliant, graceful, and capable you truly are—never shrinking your light for anyone.',
    boxFrom: '#b89cf5',
    boxTo: '#6f42c1',
    ribbon: '#f5d393',
    effect: 'stars',
  },
  {
    id: 3,
    label: 'Gift 3',
    title: 'Dreamy Adventures',
    wish: 'At sixteen, the world opens wide—may this chapter bring exciting journeys, unforgettable detours, and stories you smile about for decades.',
    boxFrom: '#f5c78e',
    boxTo: '#c97d3c',
    ribbon: '#fff1d6',
    effect: 'confetti',
  },
  {
    id: 4,
    label: 'Gift 4',
    title: 'Golden Friendships',
    wish: 'May you always be surrounded by warm, loyal hearts who celebrate your wins, listen to your dreams, and cheer for the real you.',
    boxFrom: '#8ad8d0',
    boxTo: '#2f8f8b',
    ribbon: '#fde6b8',
    effect: 'bubbles',
  },
  {
    id: 5,
    label: 'Gift 5',
    title: 'Sweetest Mornings',
    wish: 'May your days greet you with soft sunlight, calm minds, fresh energy, and tiny unexpected moments that quietly make everything better.',
    boxFrom: '#f7b2a3',
    boxTo: '#d45d63',
    ribbon: '#ffe9b5',
    effect: 'petals',
  },
  {
    id: 6,
    label: 'Gift 6',
    title: 'Bold Curiosity',
    wish: 'Never lose your wonder, Dikshita zha. Keep asking big questions, trying new paths, and chasing every spark that lights up your imagination.',
    boxFrom: '#9ec5fe',
    boxTo: '#4f62c7',
    ribbon: '#f5d393',
    effect: 'sparkles',
  },
  {
    id: 7,
    label: 'Gift 7',
    title: 'Radiant Health',
    wish: 'May you be blessed with glowing health, restful nights, steady strength, and vibrant energy for every dream waiting ahead.',
    boxFrom: '#e5a4cb',
    boxTo: '#9c4178',
    ribbon: '#f7dfa8',
    effect: 'glow',
  },
  {
    id: 8,
    label: 'Gift 8',
    title: 'Fearless Dreams',
    wish: 'Write down your wildest wishes for your future—and watch how gracefully your dedication turns each one into reality.',
    boxFrom: '#ffd1dc',
    boxTo: '#b84b7a',
    ribbon: '#f5c76e',
    effect: 'butterflies',
  },
  {
    id: 9,
    label: 'Gift 9',
    title: 'Timeless Grace',
    wish: 'May your kindness always return to you tenfold, wrapping your path in warmth, peace, and quiet magic wherever you go.',
    boxFrom: '#cdb4f6',
    boxTo: '#7d4ea8',
    ribbon: '#fce2b1',
    effect: 'goldRing',
  },
  {
    id: 10,
    label: 'Gift 10',
    title: 'Pure Magic',
    wish: 'Happy Sweet 16, Dikshita zha! May every single month of this milestone year outshine the last and leave you proud of who you are becoming.',
    boxFrom: '#f7cf86',
    boxTo: '#d1785e',
    ribbon: '#fff3e2',
    effect: 'firework',
  },
];

export const BUTTERFLY_MESSAGES: string[] = [
  'You carry a rare warmth that brightens ordinary days.',
  'Sweet 16 looks absolutely radiant on you, Dikshita zha!',
  'Your smile is genuinely one of the best sights in any room.',
  'Every great story needs a heroine—this is your favorite chapter yet.',
  'You are thoughtful, brave, and beautifully one of a kind.',
  'Little steps forward today build the brightest tomorrow.',
  'Never forget how deeply appreciated you are by the people around you.',
  'Your kindness leaves tiny sparkles everywhere you walk.',
  'Keep trusting your instincts—your heart knows the way.',
  'May your days stay as light and colorful as butterfly wings.',
  'You deserve every happy surprise waiting just around the corner.',
  'Watching you grow into yourself is truly something special.',
];

export const BUTTERFLY_GOLDEN_SECRET =
  'Secret Golden Whisper: Out of a million stars in the sky, AAYUSH made this whole enchanted garden just to see you smile today.';

export const BALLOON_COMPLIMENTS: string[] = [
  "You're amazing",
  'Keep smiling',
  'Stay happy',
  'Keep shining',
  'Never stop dreaming',
  'Believe in yourself',
  'Your future is bright',
  'Keep growing',
  "You're one of a kind",
  'Enjoy every moment',
  'You inspire warmth',
  'Stay wonderfully you',
  'Dream even bigger',
  'Your heart is pure gold',
  'Magic follows your smile',
  'Sweet 16 suits you',
];

export const BALLOON_PALETTES = [
  { body: '#f4a7b9', highlight: '#ffe1e8', shadow: '#b55670' },
  { body: '#c8a6f7', highlight: '#ede2ff', shadow: '#7b52b8' },
  { body: '#f5d393', highlight: '#fff4d6', shadow: '#b8883b' },
  { body: '#89d6d0', highlight: '#dafaf7', shadow: '#3a8c88' },
  { body: '#f7b29c', highlight: '#ffe4db', shadow: '#b85c42' },
  { body: '#9bc2f7', highlight: '#e0eeff', shadow: '#4b6fa8' },
  { body: '#ee9ccf', highlight: '#ffddf2', shadow: '#a14b82' },
];

export interface StarWish {
  id: number;
  name: string;
  x: number; // percentage
  y: number; // percentage
  message: string;
}

export const STAR_WISHES: StarWish[] = [
  {
    id: 1,
    name: 'Star of Joy',
    x: 16,
    y: 34,
    message: 'May happiness find you effortlessly—in favorite songs, sunny afternoons, and honest laughter with people you love.',
  },
  {
    id: 2,
    name: 'Star of Courage',
    x: 36,
    y: 20,
    message: 'Whenever a dream feels big, remember you already hold the courage and grace to step right toward it, Dikshita zha.',
  },
  {
    id: 3,
    name: 'Star of Wonder',
    x: 54,
    y: 52,
    message: 'Keep your eyes open to beauty, curiosity, and new horizons. Sixteen is just the prologue of everything wonderful waiting for you.',
  },
  {
    id: 4,
    name: 'Star of Peace',
    x: 74,
    y: 24,
    message: 'May calm, clarity, and gentle balance stay close to your heart through every busy season and exciting milestone ahead.',
  },
  {
    id: 5,
    name: 'Star of Forever Glow',
    x: 86,
    y: 58,
    message: 'Never dim your sparkle to fit in—you were meant to glow bright enough to light your own constellation.',
  },
];

export type WishCategory = 'All' | 'Joy' | 'Dreams' | 'Strength' | 'Love';

export interface TreasureWish {
  id: number;
  category: Exclude<WishCategory, 'All'>;
  title: string;
  text: string;
  icon:
    | 'heart'
    | 'star'
    | 'sparkles'
    | 'sun'
    | 'moon'
    | 'crown'
    | 'flower'
    | 'music'
    | 'feather'
    | 'compass'
    | 'gift'
    | 'gem'
    | 'flame'
    | 'smile'
    | 'cloud'
    | 'award'
    | 'book'
    | 'camera'
    | 'globe'
    | 'leaf';
}

export const TREASURE_WISHES: TreasureWish[] = [
  { id: 1, category: 'Joy', title: 'Brightest Days', text: 'May every morning bring a fresh reason to smile warmly, Dikshita zha.', icon: 'sun' },
  { id: 2, category: 'Dreams', title: 'Unbounded Skies', text: 'Dream beyond ordinary borders—your potential stretches farther than you imagine.', icon: 'compass' },
  { id: 3, category: 'Strength', title: 'Steady Grace', text: 'Even on challenging days, may you stand tall with quiet poise and strength.', icon: 'crown' },
  { id: 4, category: 'Love', title: 'Surrounded by Care', text: 'May your life always feel held by genuine affection and loyal company.', icon: 'heart' },
  { id: 5, category: 'Joy', title: 'Favorite Songs', text: 'May every playlist sound sweeter when shared with people who get your vibe.', icon: 'music' },
  { id: 6, category: 'Dreams', title: 'Sweet 16 Magic', text: 'May sixteen open doors to places, passions, and milestones you truly love.', icon: 'sparkles' },
  { id: 7, category: 'Strength', title: 'Unshakable Belief', text: 'Trust your voice—your ideas and feelings matter more than you know.', icon: 'star' },
  { id: 8, category: 'Love', title: 'Warm Memories', text: 'May this year give you keepsake moments you will treasure for a lifetime.', icon: 'camera' },
  { id: 9, category: 'Joy', title: 'Lightness of Heart', text: 'May worries stay small and tiny everyday wonders feel huge.', icon: 'feather' },
  { id: 10, category: 'Dreams', title: 'Blooming Talents', text: 'May every skill and passion you nurture blossom effortlessly this year.', icon: 'flower' },
  { id: 11, category: 'Strength', title: 'Inner Calm', text: 'May peace find you quickly whenever life gets noisy or rushed.', icon: 'moon' },
  { id: 12, category: 'Love', title: 'True Kindness', text: 'May the gentleness you offer others always find its way back to you.', icon: 'gift' },
  { id: 13, category: 'Joy', title: 'Contagious Smiles', text: 'Keep sharing that effortless grin—it lifts the whole mood of the room.', icon: 'smile' },
  { id: 14, category: 'Dreams', title: 'New Horizons', text: 'May travel, curiosity, and learning carry you toward inspiring places.', icon: 'globe' },
  { id: 15, category: 'Strength', title: 'Rare Resilience', text: 'Every obstacle you pass will only polish the diamond you already are.', icon: 'gem' },
  { id: 16, category: 'Love', title: 'Deep Belonging', text: 'May you always feel valued, understood, and celebrated just as you are.', icon: 'heart' },
  { id: 17, category: 'Joy', title: 'Golden Hours', text: 'Here is to sunsets, candid photos, and conversations that go past midnight.', icon: 'sun' },
  { id: 18, category: 'Dreams', title: 'Pages Ahead', text: 'May the next chapters of your story be filled with awe and pride.', icon: 'book' },
  { id: 19, category: 'Strength', title: 'Courageous Spark', text: 'Keep the brave spark inside you burning bright through every new season.', icon: 'flame' },
  { id: 20, category: 'Love', title: 'Honest Laughter', text: 'May you never run out of inside jokes and people who make life joyful.', icon: 'smile' },
  { id: 21, category: 'Joy', title: 'Soft Comfort', text: 'May cozy evenings and peaceful weekends always recharge your spirit.', icon: 'cloud' },
  { id: 22, category: 'Dreams', title: 'Big Wins', text: 'May every late-night effort turn into moments that make you beam with pride.', icon: 'award' },
  { id: 23, category: 'Strength', title: 'Growing Roots', text: 'Like a young garden in spring, keep growing steadily and beautifully.', icon: 'leaf' },
  { id: 24, category: 'Love', title: 'Cherished Moments', text: 'Pause often to soak in how loved and celebrated you are today.', icon: 'sparkles' },
  { id: 25, category: 'Joy', title: 'Delightful Surprises', text: 'May unexpected good news knock on your door all year long.', icon: 'gift' },
  { id: 26, category: 'Dreams', title: 'Creative Fire', text: 'Never stop imagining new worlds, bold goals, and wonderful possibilities.', icon: 'star' },
  { id: 27, category: 'Strength', title: 'Kind Boundaries', text: 'May you protect your peace with grace and always choose what lifts you.', icon: 'crown' },
  { id: 28, category: 'Love', title: 'Radiant Presence', text: 'You make ordinary days feel noticeably warmer just by being yourself.', icon: 'flower' },
  { id: 29, category: 'Joy', title: 'Unfiltered Happiness', text: 'May joy stay loud in your laughter and calm in your quietest hours.', icon: 'music' },
  { id: 30, category: 'Dreams', title: 'A Brilliant Future', text: 'Here is to everything extraordinary waiting ahead for Dikshita zha at 16 and beyond.', icon: 'gem' },
];

export const SECRET_LETTER_TEXT = `Dear Dikshita zha,

Happy 16th Birthday!

Turning sixteen is such a rare, glowing milestone—a bridge between all the sweet memories that shaped you and all the breathtaking adventures waiting just ahead. I wanted to build something more lasting than a simple message, a little enchanted world crafted just to remind you how genuinely special you are.

As you step into this new year, I hope you always remember a few simple truths: your smile makes days brighter, your kindness leaves a real mark on people, and you are far stronger and more capable than you ever give yourself credit for.

I wish you mornings that feel calm and hopeful, friendships that stay loyal and full of laughter, goals that excite you, and the quiet confidence to chase every dream without hesitation. May you stay curious, stay healthy, stay wonderfully yourself, and never stop believing in how radiant your future is going to be.

Enjoy every minute of being 16—make bold memories, laugh loudly, celebrate your wins, and let life surprise you with all the happiness you deserve.

With warmest wishes and lots of care,
AAYUSH`;

export const SECRET_LETTER_PS =
  'P.S. You found the hidden wax-seal secret! Save this little adventure whenever you need a reminder that someone out there is cheering loudly for your happiness. — AAYUSH';

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  secret?: boolean;
}

export const BADGE_DEFS: BadgeDef[] = [
  {
    id: 'door-keeper',
    title: 'Key to Wonder',
    description: 'Opened the Magical Door to begin your Sweet 16 journey.',
  },
  {
    id: 'gift-collector',
    title: 'Wish Keeper',
    description: 'Unwrapped all 10 enchanted boxes in the Gift Kingdom.',
  },
  {
    id: 'butterfly-whisperer',
    title: 'Wing Catcher',
    description: 'Caught 8 drifting butterflies in the twilight garden.',
  },
  {
    id: 'sky-popper',
    title: 'Sky Celebrant',
    description: 'Popped 8 joyful balloons in Balloon World.',
  },
  {
    id: 'constellation',
    title: 'Star Weaver',
    description: 'Collected all 5 glowing stars to complete your constellation.',
  },
  {
    id: 'cake-master',
    title: 'Sweet 16 Flame',
    description: 'Lit every single one of the 16 birthday candles.',
  },
  {
    id: 'easter-moon',
    title: 'Moonlight Secret',
    description: 'Discovered the hidden welcome emblem Easter egg.',
    secret: true,
  },
  {
    id: 'easter-golden',
    title: 'Golden Butterfly',
    description: 'Caught the rare shimmering golden butterfly.',
    secret: true,
  },
  {
    id: 'easter-seal',
    title: 'Hidden P.S.',
    description: 'Tapped the wax seal after opening the secret letter.',
    secret: true,
  },
];
