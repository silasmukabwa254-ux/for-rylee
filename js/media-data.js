/**
 * For Rylee — Boxing Day 2026
 * Central Gallery Catalog (js/media-data.js)
 *
 * HOW TO CUSTOMIZE:
 * - Add, remove, or reorder entries in `MEMORIES_DATA` below—no HTML edits required.
 * - Supported `type` values: 'photo' | 'video'
 * - Supported `category` values: 'Moments' | 'Smiles' | 'Videos'
 * - `poster` is optional for videos (e.g., 'assets/photos/photo-7.jpg' or '').
 * - The final video item (`video-3.mp4` / `featured: true`) is automatically highlighted
 *   at the bottom of the gallery as a full-width spotlight tribute card.
 */

const MEMORIES_DATA = [
  /* =========================================================================
     PHOTOS (photo-1.jpg through photo-12.jpg)
     ========================================================================= */
  {
    id: 1,
    type: 'photo',
    category: 'Smiles',
    src: 'assets/photos/photo-1.jpg',
    poster: '',
    title: 'Ocean Light & That Smile',
    caption:
      'Effortless grace against the waves—one look over your shoulder and your smile outshines the entire coastline.',
  },
  {
    id: 2,
    type: 'photo',
    category: 'Moments',
    src: 'assets/photos/photo-2.jpg',
    poster: '',
    title: 'Quiet Grace by the Sea',
    caption:
      'A peaceful stillness that mirrors your heart—grounded, gentle, and quietly radiant in every season.',
  },
  {
    id: 3,
    type: 'photo',
    category: 'Smiles',
    src: 'assets/photos/photo-3.jpg',
    poster: '',
    title: 'Unforgettable Warmth',
    caption:
      'There is a rare kindness in your eyes and a genuineness in your smile that makes everything around you brighter.',
  },
  {
    id: 4,
    type: 'photo',
    category: 'Moments',
    src: 'assets/photos/photo-4.jpg',
    poster: '',
    title: 'Beauty, Grit & Purpose',
    caption:
      'Standing tall in all you poured your heart into—an inspiring reflection of your dedication, faith, and strength.',
  },
  {
    id: 5,
    type: 'photo',
    category: 'Smiles',
    src: 'assets/photos/photo-5.jpg',
    poster: '',
    title: 'Pure Milestone Joy',
    caption:
      'Celebrating someone truly special whose heart uplifts everyone around her and deserves every rose along the way.',
  },
  {
    id: 6,
    type: 'photo',
    category: 'Moments',
    src: 'assets/photos/photo-6.jpg',
    poster: '',
    title: 'Montana Sunset Horizons',
    caption:
      'Out on the open water beneath a soft rose-gold sky—full of adventure, freedom, and unmistakable joy.',
  },
  {
    id: 7,
    type: 'photo',
    category: 'Smiles',
    src: 'assets/photos/photo-7.jpg',
    poster: '',
    title: 'Caught in Golden Hour',
    caption:
      'Even a quiet afternoon drive feels luminous when a ribbon of golden sunlight catches someone as captivating as you.',
  },
  {
    id: 8,
    type: 'photo',
    category: 'Moments',
    src: 'assets/photos/photo-8.jpg',
    poster: '',
    title: 'City Lights & Bold Faith',
    caption:
      'Playful, confident, and unapologetically true to who you are—carrying your light wherever the evening leads.',
  },
  {
    id: 9,
    type: 'photo',
    category: 'Moments',
    src: 'assets/photos/photo-9.jpg',
    poster: '',
    title: 'Across Eight Thousand Miles',
    caption:
      'Proof that oceans and time zones fade into the background whenever I get to see your face and hear your voice.',
  },
  {
    id: 10,
    type: 'photo',
    category: 'Smiles',
    src: 'assets/photos/photo-10.jpg',
    poster: '',
    title: 'Salt Air & Bright Smiles',
    caption:
      'Even beneath overcast coastal skies, your smile brings its own warmth and sunshine to everyone around you.',
  },
  {
    id: 11,
    type: 'photo',
    category: 'Moments',
    src: 'assets/photos/photo-11.jpg',
    poster: '',
    title: 'Wonder & Gentle Joy',
    caption:
      'Looking up with pure delight—your adventurous heart and gentle spirit make every moment unforgettable.',
  },
  {
    id: 12,
    type: 'photo',
    category: 'Smiles',
    src: 'assets/photos/photo-12.jpg',
    poster: '',
    title: 'A Sparkle All Your Own',
    caption:
      'Radiating warmth, joy, and unmistakable light in every room you enter—you truly shine from the inside out.',
  },

  /* =========================================================================
     RYLEE'S GALLERY VIDEOS (video-1.mp4 through video-3.mp4)
     Note: Your 4th uploaded clip of Rylee is also saved at `assets/videos/video-4.mp4`
     and can be enabled anytime by uncommenting the optional block below.
     ========================================================================= */
  {
    id: 13,
    type: 'video',
    category: 'Videos',
    src: 'assets/videos/video-1.mp4',
    poster: '',
    title: 'A Voice Full of Heaven',
    caption:
      'Hearing you sing from the depths of your heart is unforgettable—pure devotion, artistry, and a gift meant to shine.',
  },
  {
    id: 14,
    type: 'video',
    category: 'Videos',
    src: 'assets/videos/video-2.mp4',
    poster: '',
    title: 'Unstoppable Joy & Praise',
    caption:
      'Your energy, faith, and unfiltered joy could light up the darkest night—never stop being this wonderfully alive.',
  },
  {
    id: 15,
    type: 'video',
    category: 'Videos',
    src: 'assets/videos/video-3.mp4',
    poster: '',
    title: 'Golden Sunlight Drive',
    caption:
      'Afternoon sunlight and effortless poise—another favorite glimpse of the radiance you carry everywhere you go.',
  },
  /*
  {
    id: 16,
    type: 'video',
    category: 'Videos',
    src: 'assets/videos/video-4.mp4',
    poster: '',
    title: 'Warmth Like Family',
    caption:
      'Sweet, unguarded laughter and gentle patience—another glimpse of the loving heart you carry into every room.',
  },
  */

  /* =========================================================================
     YOUR PERSONAL BOXING DAY VIDEO TRIBUTE (Spotlight Card at Bottom)
     Waiting for your personal video upload -> `assets/videos/personal-message.mp4`
     ========================================================================= */
  {
    id: 17,
    type: 'video',
    category: 'Videos',
    src: 'assets/videos/personal-message.mp4',
    poster: '',
    featured: true,
    awaitingUpload: true,
    title: 'A Personal Boxing Day Message For You',
    caption:
      'Set aside at the heart of this keepsake just for you, Rylee—celebrating all that you are and sending my deepest care from Kenya to Montana.',
  },
];

window.MEMORIES_DATA = MEMORIES_DATA;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MEMORIES_DATA };
}
