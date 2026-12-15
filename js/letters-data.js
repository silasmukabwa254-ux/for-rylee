/**
 * For Rylee — A Special Surprise
 * Central Letters & Prayer Jar Data (js/letters-data.js)
 *
 * HOW TO PERSONALIZE:
 * 1. `OPEN_WHEN_LETTERS`: Edit any `label`, `tag`, `salutation`, `body` paragraphs,
 *    `closing`, `verseText`, or `verseRef`. (`body` can be an array of paragraphs
 *    or a single string separated by blank lines.)
 * 2. `BLESSINGS_JAR`: Edit any `theme`, `verseText`, `verseRef`, or 2-sentence `prayer`.
 * No HTML changes are needed when updating text here.
 */

const OPEN_WHEN_LETTERS = [
  {
    id: 1,
    label: 'Open This First',
    tag: '01 // Open First',
    salutation: 'Dearest Rylee,',
    body: [
      'Before you explore everything else waiting inside this page, I wanted there to be a quiet note right at the beginning with your name on it—something crafted thoughtfully to remind you how deeply appreciated, admired, and cherished you are.',
      'You carry a warmth that cannot be faked and a light that leaves people better than you found them. Watching the way you love God, pursue what matters, and bring genuine joy into the room is something I never take for granted.',
      'May these words wrap around you like peace itself. I hope every corner of this little keepsake brings a smile to your face and reminds you that, even thousands of miles away, someone is thanking God for you today.'
    ],
    closing: 'With gratitude and care across every mile',
    verseText:
      'The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you; the Lord turn his face toward you and give you peace.',
    verseRef: 'Numbers 6:24–26'
  },
  {
    id: 2,
    label: 'Open When You Need a Reminder of How Special You Are',
    tag: '02 // Your Worth',
    salutation: 'Dearest Rylee,',
    body: [
      'If today has blurred your view of yourself even a little, pause right here and take a breath. You are not ordinary, and you have never been easy to forget—there is a rare sincerity in your heart, your voice, and your kindness that stands apart.',
      'You don’t have to earn your worth by being flawless or holding everything together on your own. Who you already are—your compassion, your laughter, your grit, and the faith burning quietly inside you—means more than words can easily measure.',
      'Never dim your light to fit smaller spaces, Rylee. You are deeply valued, wonderfully made, and rejoiced over by the One who knows every detail of your heart.'
    ],
    closing: 'Cheering you on always',
    verseText:
      'The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing.',
    verseRef: 'Zephaniah 3:17'
  },
  {
    id: 3,
    label: "Open When You're Having a Heavy or Overwhelming Day",
    tag: '03 // Steady Rest',
    salutation: 'Dearest Rylee,',
    body: [
      'Some days ask more of your shoulders than anyone around you realizes. If today feels noisy, exhausting, or heavy, please remember that you do not have to carry every answer or fix every tomorrow before tonight ends.',
      'Give yourself permission to exhale and lay the weight down. Strength isn’t pretending nothing hurts—sometimes the bravest thing you can do is rest in God’s hands and let His gentleness steady your breathing again.',
      'Even from across the world, you are never walking through a hard day unprayed for. My support is firmly in your corner, and I am asking God to surround your mind and heart with quiet, unshakable rest.'
    ],
    closing: 'Holding you up in prayer',
    verseText:
      'Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls. For my yoke is easy and my burden is light.',
    verseRef: 'Matthew 11:28–30'
  },
  {
    id: 4,
    label: 'Open When Kenya & Montana Feel Miles Apart',
    tag: '04 // Across the Miles',
    salutation: 'Dearest Rylee,',
    body: [
      'Eight thousand six hundred miles looks wide on a map, and ten hours of time difference can make two skies feel worlds away—morning sun rising over Eldoret while Montana settles beneath the stars.',
      'Yet distance has never once lessened how much I care about your well-being or how genuinely grateful I am for you. Real care isn’t measured by zip codes; it shows up in thoughtfulness, consistency, and prayers lifted across time zones.',
      'Whenever the miles feel long, remember that prayers travel without delay. Wherever your day takes you under that big Montana sky, you are thought of warmly and appreciated deeply from right here in Kenya.'
    ],
    closing: 'From Eldoret skies to yours',
    verseText: 'I thank my God every time I remember you.',
    verseRef: 'Philippians 1:3'
  },
  {
    id: 5,
    label: "Open When You're Dreaming About Your Future",
    tag: '05 // Your Future',
    salutation: 'Dearest Rylee,',
    body: [
      'When you look ahead at everything God is placing on your heart—your songs yet to be recorded, the doors yet to open, and the chapters still waiting to be written—I hope you feel boldness rather than hesitation.',
      'You have already shown how much beauty comes from perseverance and faith. The gifts inside you were placed there with intention, and none of your prayers, preparation, or quiet obedience will ever go wasted.',
      'Keep dreaming big and stepping forward with confidence, Rylee. The Author of your story sees the whole horizon ahead of you, and what He is building in your life is full of hope and purpose.'
    ],
    closing: 'Believing in all that lies ahead for you',
    verseText:
      '“For I know the plans I have for you,” declares the Lord, “plans to prosper you and not to harm you, plans to give you hope and a future.”',
    verseRef: 'Jeremiah 29:11'
  },
  {
    id: 6,
    label: 'Open Just Because You Deserve to Smile Today',
    tag: '06 // Pure Joy',
    salutation: 'Dearest Rylee,',
    body: [
      'No special occasion required for this one—just an honest reminder that your smile has a way of brightening an entire day without even trying.',
      'Between busy schedules and everyday responsibilities, I hope today gives you a golden-hour drive, a song you love turned all the way up, and a moment of unhurried laughter that reaches your eyes.',
      'Thank you for being genuinely, unapologetically you. You mean so much, you bring rare light into this world, and you deserve every bit of joy coming your way today.'
    ],
    closing: 'Hoping you’re smiling right now',
    verseText:
      'She is clothed with strength and dignity; she can laugh at the days to come.',
    verseRef: 'Proverbs 31:25'
  }
];

const BLESSINGS_JAR = [
  {
    id: 1,
    theme: 'Peace',
    verseText:
      'You will keep in perfect peace those whose minds are steadfast, because they trust in you.',
    verseRef: 'Isaiah 26:3',
    prayer:
      'Lord, wrap Rylee’s mind and heart in a deep, settled peace that outlasts every noisy moment of the day. Let Your presence be the quiet anchor she can rest in tonight and always.'
  },
  {
    id: 2,
    theme: 'Strength',
    verseText:
      'But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.',
    verseRef: 'Isaiah 40:31',
    prayer:
      'Father, breathe fresh strength into Rylee wherever she feels stretched thin or tired. Lift her spirit effortlessly above every challenge and fill her steps with steady endurance.'
  },
  {
    id: 3,
    theme: 'Joy',
    verseText:
      'You make known to me the path of life; you will fill me with joy in your presence, with eternal pleasures at your right hand.',
    verseRef: 'Psalm 16:11',
    prayer:
      'God of all joy, fill Rylee’s days with unforced laughter, light-filled moments, and the unmistakable gladness of walking closely with You. Guard her radiant smile through every season ahead.'
  },
  {
    id: 4,
    theme: 'Grace',
    verseText:
      'But he said to me, “My grace is sufficient for you, for my power is made perfect in weakness.”',
    verseRef: '2 Corinthians 12:9',
    prayer:
      'Lord, remind Rylee that she never has to carry life by her own strength alone because Your grace meets her gently in every detail. Let Your kindness cover her shortcomings and amplify her courage.'
  },
  {
    id: 5,
    theme: 'Protection',
    verseText:
      'The Lord will keep you from all harm—he will watch over your life; the Lord will watch over your coming and going both now and forevermore.',
    verseRef: 'Psalm 121:7–8',
    prayer:
      'Heavenly Father, place Your hand of protection over every road Rylee travels, every room she enters, and every night she rests. Keep her safe under Your watchful care across every mile in Montana and beyond.'
  },
  {
    id: 6,
    theme: 'Purpose',
    verseText:
      'For we are God’s handiwork, created in Christ Jesus to do good works, which God prepared in advance for us to do.',
    verseRef: 'Ephesians 2:10',
    prayer:
      'Lord, illuminate the unique calling, creativity, and songs You have woven into Rylee’s life. Open the right doors before her and give her clear confidence in the purpose You prepared for her.'
  },
  {
    id: 7,
    theme: 'Light',
    verseText:
      'You are the light of the world. A town built on a hill cannot be hidden.',
    verseRef: 'Matthew 5:14',
    prayer:
      'Jesus, continue shining Your unmistakable glow through Rylee’s life, voice, and compassion. May the warmth she carries point weary hearts straight toward Your goodness and hope.'
  },
  {
    id: 8,
    theme: 'Rest',
    verseText:
      'He says, “Be still, and know that I am God.”',
    verseRef: 'Psalm 46:10',
    prayer:
      'Father, quiet every anxious thought trying to rush Rylee’s heart and invite her into gentle stillness. Let her sleep deeply and wake refreshed in the certainty that You hold her tomorrow.'
  },
  {
    id: 9,
    theme: 'Hope',
    verseText:
      'May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.',
    verseRef: 'Romans 15:13',
    prayer:
      'God of hope, pour fresh expectation over Rylee’s dreams and prayers for the year ahead. Let hope overflow in her spirit even before she sees the full answer unfold.'
  },
  {
    id: 10,
    theme: 'Favor',
    verseText:
      'May the favor of the Lord our God rest on us; establish the work of our hands for us—yes, establish the work of our hands.',
    verseRef: 'Psalm 90:17',
    prayer:
      'Lord, let Your favor rest richly upon Rylee’s work, her music, and every endeavor she commits into Your hands. Bless her diligence and bring fruitful beauty out of all she builds.'
  },
  {
    id: 11,
    theme: 'Courage',
    verseText:
      'Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
    verseRef: 'Joshua 1:9',
    prayer:
      'Father, replace every trace of hesitation in Rylee’s path with fearless, faith-anchored confidence. Remind her in every new chapter that You walk right beside her wherever she goes.'
  },
  {
    id: 12,
    theme: 'Faithfulness',
    verseText:
      'Because of the Lord’s great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness.',
    verseRef: 'Lamentations 3:22–23',
    prayer:
      'Merciful God, greet Rylee each morning under the Montana sky with fresh mercies tailored to that day. Let her see unmistakable reminders of Your steady love and faithfulness all year long.'
  }
];

/* ===========================================================================
   PHASE 5A: "Things I Admire About You" Swipeable Card Stack (10 Cards)
   =========================================================================== */
const ADMIRE_CARDS = [
  {
    id: 1,
    category: 'Your Faith',
    title: 'That Unmistakable Jesus Glow',
    detail:
      'Your love for God is not performative—it lives in the way you worship, the way you trust Him in quiet moments, and the genuine light people feel simply being around you.'
  },
  {
    id: 2,
    category: 'Your Voice',
    title: 'A Song That Carries Heaven',
    detail:
      'When you sing from the depths of your heart, there is raw honesty and devotion in every note—a gift placed inside you for a purpose far bigger than any stage.'
  },
  {
    id: 3,
    category: 'Your Warmth',
    title: 'Kindness Without Pretense',
    detail:
      'You have a rare way of making people feel genuinely seen, welcomed, and cared for—never guarded or cold, always leading with warmth and sincerity.'
  },
  {
    id: 4,
    category: 'Your Smile',
    title: 'Sunlight in Every Room',
    detail:
      'One genuine smile from you changes the atmosphere immediately. It carries a contagious joy that lingers long after the moment has passed.'
  },
  {
    id: 5,
    category: 'Your Resilience',
    title: 'Quiet Grit & Steady Grace',
    detail:
      'You don’t quit when seasons ask hard things of you. You keep showing up, pressing forward, and holding onto faith with remarkable courage and poise.'
  },
  {
    id: 6,
    category: 'Your Authenticity',
    title: 'Unapologetically Real',
    detail:
      'In a world full of filters and pretending, you remain refreshingly honest, grounded, and true to who God created you to be.'
  },
  {
    id: 7,
    category: 'Your Joy',
    title: 'Wholehearted & Full of Life',
    detail:
      'Whether praising at full volume on a night drive or laughing out under open Montana skies, you embrace life with a spirit that feels wonderfully alive.'
  },
  {
    id: 8,
    category: 'Your Heart',
    title: 'Gentle Patience & Compassion',
    detail:
      'The tenderness and patience you show toward the people you love reveals the true richness of your character—a heart anchored in grace.'
  },
  {
    id: 9,
    category: 'Your Ambition',
    title: 'Courage to Pursue Calling',
    detail:
      'Watching you step into milestones, dream boldly about the music ahead, and build a meaningful life with purpose is genuinely inspiring.'
  },
  {
    id: 10,
    category: 'Simply You',
    title: 'Irreplaceable in Every Way',
    detail:
      'Beyond any single quality, it is the whole of who you are, Rylee—deeply appreciated, sincerely admired, and cherished across every mile.'
  }
];

/* ===========================================================================
   PHASE 5B: Gold Foil Scratch-to-Reveal Keepsake Promise
   Edit `eyebrow`, `title`, `promise`, or `signature` anytime.
   =========================================================================== */
const SCRATCH_PROMISE_DATA = {
  eyebrow: 'A Personal Promise • Kept in Gold',
  title: 'Always in Your Corner, Across Every Mile',
  promise:
    'No matter what the seasons ahead hold or how many miles stretch between Eldoret and Montana, here is my steady promise to you: you will always have someone cheering for your dreams, thanking God for your light, and lifting your name in sincere prayer. You never walk unappreciated or unprayed for, Rylee.',
  signature: '— Silas, from Kenya to Montana'
};

window.OPEN_WHEN_LETTERS = OPEN_WHEN_LETTERS;
window.BLESSINGS_JAR = BLESSINGS_JAR;
window.ADMIRE_CARDS = ADMIRE_CARDS;
window.SCRATCH_PROMISE_DATA = SCRATCH_PROMISE_DATA;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    OPEN_WHEN_LETTERS,
    BLESSINGS_JAR,
    ADMIRE_CARDS,
    SCRATCH_PROMISE_DATA
  };
}
