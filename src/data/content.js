/* ========== EDIT ONLY THIS PART ========== */
export const HER = "Vinni";
export const ME = "Akash";
export const YEAR = 2027;

// Put photos in public/photos/ and list them here
export const HER_PHOTOS = [
  {
    src: "/photos/her-peace.jpg",
    step: "A playful pause",
    note: "Peace, and that wink",
    quote: "Even a peace sign cannot hide how brightly you smile.",
    wish: "May this year give you more silly, happy seconds like this one.",
  },
  {
    src: "/photos/her-balcony.jpg",
    step: "Hills behind you",
    note: "Still, and so lovely",
    quote: "You stand still, and the whole view behind you feels softer.",
    wish: "May the quiet views find you, and may you always feel at ease in them.",
  },
  {
    src: "/photos/her-ledge.jpg",
    step: "A wide sky",
    note: "Mountains, and you",
    quote: "Some places look bigger because you are sitting in them.",
    wish: "May 2027 bring you open skies, slow afternoons, and reasons to stay a while.",
  },
  {
    src: "/photos/her-hills.jpg",
    step: "Sage and sunlight",
    note: "The hills showed up",
    quote: "The hills were beautiful. You made the whole picture kinder.",
    wish: "May you keep finding places that feel as calm as this one.",
  },
  {
    src: "/photos/her-tree.jpg",
    step: "Looking back",
    note: "Pink, pine, and you",
    quote: "You turn around, and the moment turns with you.",
    wish: "May you keep looking back on this year with a smile that easy.",
    pos: "50% 0%",
  },
  {
    src: "/photos/her-swing.jpg",
    step: "Lights around you",
    note: "A swing full of lights",
    quote: "You sat there, and the night decided to sparkle.",
    wish: "May this year wrap more evenings in warm light, just like this.",
  },
  {
    src: "/photos/her-lights.jpg",
    step: "That bright smile",
    note: "Smiling under the lights",
    quote: "Some smiles light more than the street around them.",
    wish: "May you keep that smile close, and wear it as often as you like.",
    pos: "50% 38%",
  },
  {
    src: "/photos/her-flower.jpg",
    step: "A night kept",
    note: "A flower in the night",
    quote: "A small flower, and still you are the brightest thing in the frame.",
    wish: "May the nights ahead feel this soft, and this worth keeping.",
  },
  {
    src: "/photos/her-smile.jpg",
    step: "Close, and you",
    note: "That close-up smile",
    quote: "This is the kind of smile a new year should begin with.",
    wish: "May 2027 start gently, and keep finding you smiling like this.",
    pos: "50% 18%",
  },
];

export const US_PHOTOS = [
  { src: "/photos/us-day.jpg", step: "An easy cafe day", note: "Sunglasses and an easy day", wide: true, pos: "42% 40%" },
  { src: "/photos/us-night.jpg", step: "Night lights", note: "Night lights, good company", pos: "48% 32%" },
  { src: "/photos/us-coffee.jpg", step: "A coffee pause", note: "Coffee, and a little pause", wide: true, pos: "50% 42%" },
];

export const FINALE_PHOTO = {
  src: "/photos/her-heart.jpg",
  note: "A flower in the night, kept close",
};

export const HER_JOURNEY = {
  kicker: "Little stories",
  title: "Journey to you",
  note: "Four moments in every row. Tap one to open the quote and the wish inside.",
};

export const US_JOURNEY = {
  kicker: "The days we kept",
  title: "Our journey",
  note: "Use the arrows to bring each day to the front.",
};

export const WISHES = [
  "May this year be gentle with you and generous to you.",
  "May the things you quietly hope for find their way to you.",
  "May you have many days that end with you smiling.",
  "May you always know how much you are appreciated.",
];

export const REASONS = [
  { icon: "💬", title: "Easy company", text: "You make ordinary conversations fun.", tone: "rose" },
  { icon: "🤍", title: "Quiet kindness", text: "You are kind even when nobody is watching.", tone: "lilac" },
  { icon: "😄", title: "That laugh", text: "Your laugh is contagious.", tone: "gold" },
  { icon: "🌷", title: "Better days", text: "Life is simply nicer with you around.", tone: "mint" },
];

export const STAR_WISHES = [
  { id: 1, name: "Soft light", x: 18, y: 30, message: "May this year feel lighter, and kinder, for you." },
  { id: 2, name: "Little laugh", x: 50, y: 16, message: "May you keep laughing at the little things." },
  { id: 3, name: "Seen", x: 78, y: 28, message: "May the people around you notice how special you are." },
  { id: 4, name: "Full heart", x: 26, y: 62, message: "May you have more days that end with a full heart." },
  { id: 5, name: "Keep this", x: 52, y: 68, message: "May 2027 bring you moments worth keeping." },
  { id: 6, name: "Appreciated", x: 78, y: 60, message: "And may you always know you are appreciated." },
];

export const FINAL_NOTE =
  "You're a really special friend to me. I'd love to make more memories with you this year, and maybe we could start with a coffee?";

export const SHOW = {
  helloKicker: "A surprise for you",
  helloLine: "I wanted this to be the first beautiful thing you see this year.",
  surpriseKicker: "I wrote you something",
  surpriseNote: "Watch it play, or use the lights below whenever you want.",
  noteKicker: "A note for you",
  noteLines: [
    { text: "Not every year gives us everything we hoped for, but some people make it worth remembering." },
    { text: "I hope you never have to shrink your happiness to fit into anyone else's world." },
    { text: "May you find yourself doing things you once thought you couldn't, visiting places you've only imagined, and laughing until your cheeks hurt." },
    { text: "And whenever life gets a little too serious, I hope you never lose that little spark that makes you, ", em: "you." },
    { text: "Keep becoming everything you've ever wanted to be.", close: true },
  ],
  noteSign: "— Akash ✨",
  beautyKicker: "Look at you",
  beautyTitle: "How beautiful you are",
  yearKicker: "What this year kept",
  yearTitle: "Coffee, lights, and us",
  appreciateKicker: "Just so you know",
  appreciateTitle: "How special you are",
  wishKicker: "For 2027, and after",
  wishTitle: "Wishes for what's ahead",
  finaleLead: "Every wish, every hope, every kind day...",
  finaleClose: "...and they all lead back to you.",
  finaleTitle: "Happy New Year",
  finaleHeart: "Kept close, with a full heart",
};

export const TABS = [
  "Hello",
  "A surprise",
  "A note",
  "How beautiful you are",
  "This year",
  "How special you are",
  "Wishes",
  "Happy New Year",
];
/* ========================================= */
