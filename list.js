// --word bank 
const WORD_BANK = {
  // Stage 1: 2–3 letter words
  stage1: [
    "a", "am", "as", "at", "be", "by", "do", "go", "he", "if", "in", "is", "it", "me", "my",
    "no", "of", "on", "or", "so", "to", "up", "us", "we", "the", "and", "you", "for", "are",
    "add", "age", "air", "all", "art", "ask", "bag", "bat", "bee", "box", "boy", "bus", "but",
    "can", "cap", "car", "cat", "cow", "cup", "day", "dog", "egg", "eat", "end", "eye", "few",
    "fix", "fly", "fox", "fun", "hat", "hot", "how", "ice", "jar", "jet", "job", "joy", "key",
    "leg", "map", "mix", "new", "now", "oil", "old", "one", "out", "pan", "pen", "pet", "pie",
    "pig", "pot", "run", "sea", "see", "she", "six", "sky", "sun", "tea", "ten", "top", "toy",
    "try", "two", "use", "way", "win", "yes", "zoo"
  ],

  // Stage 2: 4 letter words
  stage2: [
    "able", "back", "ball", "barn", "bean", "bear", "bell", "blue", "boat", "book", "bowl", "cake",
    "calm", "camp", "card", "cave", "city", "clay", "coat", "cook", "cool", "corn", "deer", "desk",
    "dish", "door", "duck", "easy", "face", "farm", "fast", "fish", "five", "flag", "food", "four",
    "free", "frog", "game", "gate", "gift", "glad", "good", "grow", "hair", "hand", "help", "hill",
    "home", "hope", "idea", "jump", "kind", "lake", "lamp", "leaf", "lion", "love", "luck", "mail",
    "milk", "moon", "nest", "nice", "note", "open", "page", "park", "play", "pond", "pool", "rain",
    "read", "rice", "ride", "ring", "road", "rock", "roof", "room", "rose", "safe", "sail", "sand",
    "ship", "shoe", "sing", "soft", "song", "star", "swim", "tall", "team", "tree", "warm", "wave",
    "wind", "wish", "wood", "word", "yard", "zero"
  ],

  // Stage 3: 5–6 letter words
  stage3: [
    "apple", "happy", "house", "water", "smile", "music", "bread", "chair", "clock", "cloud",
    "dance", "dream", "earth", "field", "fruit", "glass", "grass", "heart", "horse", "light",
    "lunch", "money", "mouse", "ocean", "paint", "paper", "peace", "piano", "plant", "river",
    "sleep", "sound", "space", "stone", "story", "sweet", "table", "train", "world", "write",
    "flower", "friend", "garden", "forest", "summer", "winter", "family", "planet", "rabbit",
    "castle", "butter", "spring", "basket", "window", "pencil", "bridge", "circle", "simple",
    "gentle", "bright", "breeze", "cheese", "coffee", "dinner", "giant", "globe", "island",
    "jungle", "letter", "little", "lovely", "magic", "market", "monkey", "mother", "nature",
    "pocket", "rocket", "school", "smooth", "square", "stream", "street", "strong", "sugar",
    "thank", "tower", "travel", "valley", "wagon", "whale", "zebra", "camera", "circus", "cotton"
  ]
};

const STAGES = [
  { bank: WORD_BANK.stage1, words: 15, wpm: 15 }, // Level 1
  { bank: WORD_BANK.stage2, words: 25, wpm: 25 }, // Level 2
  { bank: WORD_BANK.stage3, words: 35, wpm: 35 }  // Level 3
];
// Picks random words for a level
function makeTest(stage) {
  let test = [];
  for (let i = 0; i < stage.words; i++) {
    test.push(random(stage.bank));
  }
  return test;
}