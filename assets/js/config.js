/**
 * ====================================================================
 * BIRTHDAY SURPRISE WEBSITE CONFIGURATION
 * ====================================================================
 * Customize your brother's birthday website here!
 * Everything from names, dates, photos, messages to audio can be modified.
 */

window.BIRTHDAY_CONFIG = {
  // Brother's Details
  brotherName: "NAVEEN", // Brother's name
  siblingName: "NAVEEN", // Sibling's name
  
  // Default Background Theme: Royal Midnight Neon Celebration
  defaultTheme: "royal-midnight-neon",
  
  // Birthday Date: December 4
  birthMonth: 12, // 1 - 12 (December)
  birthDay: 4,    // 1 - 31 (4th)

  // Hero Section
  hero: {
    tagline: "✦ A CELEBRATION OF A LIFETIME ✦",
    title: "Something Special Is Waiting For You, Naveen...",
    subtitle: "A little surprise for someone who makes life special.",
    btnText: "Open Your Surprise 🎁"
  },

  // Main Celebration Banner
  celebration: {
    badge: "👑 TO THE GREATEST BROTHER IN THE UNIVERSE: NAVEEN",
    heading: "HAPPY BIRTHDAY, NAVEEN! 🎉",
    subheading: "Today, we celebrate the incredible person you are.",
    quote: "Naveen, you have been my superhero without a cape, my partner-in-crime, and my lifelong anchor. Today is all about honoring you and the laughter, love, and light you bring to this world."
  },

  // Memories Scrapbook Gallery (10 Cherished Family Moments)
  memories: [
    {
      id: 1,
      title: "Smiles & Auspicious Beginnings",
      tag: "SACRED BOND",
      date: "Blessed Moments",
      image: "assets/images/photo-1.jpg",
      caption: "Side by side, radiating joy and blessings everywhere we go.",
      story: "Standing with you in moments of celebration and blessings has always meant the world to me. No matter where life takes us, having your smile beside me makes every place feel like home and every day feel auspicious.",
      rotation: -2.5
    },
    {
      id: 2,
      title: "The Unbreakable Duo",
      tag: "PARTNERS IN CRIME",
      date: "Lifelong Companions",
      image: "assets/images/photo-2.jpg",
      caption: "Tall, proud, and always standing shoulder-to-shoulder through everything.",
      story: "From our earliest days to conquering adulthood, there is no one else I would rather walk this journey with. You've been my constant anchor, tallest supporter, and the best brother in the universe.",
      rotation: 2
    },
    {
      id: 3,
      title: "Style & Endless Inside Jokes",
      tag: "PURE BROTHERHOOD",
      date: "Cherished Moments",
      image: "assets/images/photo-3.jpg",
      caption: "Dressed up and always ready with a smile and a secret joke.",
      story: "All those inside jokes, quiet glances across the room when something hilarious happens, and endless laughter. With you, every single ordinary day turns into a fun, memorable celebration.",
      rotation: -1.8
    },
    {
      id: 4,
      title: "Waterfall Adventures",
      tag: "WANDERLUST & ADVENTURE",
      date: "Nature's Embrace",
      image: "assets/images/photo-4.jpg",
      caption: "Splashing into adventures and conquering nature's beauty together.",
      story: "The best trips are never about the destination—they are about having you by my side. Splashing through waterfalls, exploring mountain greenery, and sharing unfiltered laughs make for memories that last a lifetime.",
      rotation: 2.8
    },
    {
      id: 5,
      title: "Mountain Highs & Golden Horizons",
      tag: "FOREVER MY HERO",
      date: "Serene Vistas",
      image: "assets/images/photo-5.jpg",
      caption: "Standing on top of the world with the greatest brother in the universe.",
      story: "Looking out into the wide horizon, I'm reminded of how big you dream and how tirelessly you strive for success. You inspire me every day, Naveen. You will always be my superhero and my greatest blessing.",
      rotation: -2.2
    },
    {
      id: 6,
      title: "Mother's Pride & Endless Love",
      tag: "AMMA'S BLESSING",
      date: "Unconditional Love",
      image: "assets/images/photo-6.jpg",
      caption: "Wrapped in Amma's prayers, warmth, and deepest blessings.",
      story: "Seeing you stand so proud beside Amma fills my heart with joy. You have always been her pride and joy, a caring son whose devotion and respect shine brightly in everything you do.",
      rotation: 2.2
    },
    {
      id: 7,
      title: "Morning Sun & Sibling Joy",
      tag: "PURE RADIANCE",
      date: "Sunny Mornings",
      image: "assets/images/photo-7.jpg",
      caption: "Bright morning skies and smiles that need no filter.",
      story: "Some of our best memories are the simplest ones—catching the morning breeze, sharing quiet laughs before the day begins, and knowing we have each other's backs through every step of life.",
      rotation: -1.9
    },
    {
      id: 8,
      title: "Sacred Vibhuti & Lifelong Faith",
      tag: "DIVINE GRACE",
      date: "March 29, 2024",
      image: "assets/images/photo-8.jpg",
      caption: "Auspicious blessings and a bond protected by faith.",
      story: "Stepping out from worship with sacred vibhuti and peaceful hearts. May the almighty always shield your path, grant your prayers, and shower your life with health and prosperity.",
      rotation: 2.5
    },
    {
      id: 9,
      title: "Temple Festival Nights",
      tag: "CELEBRATION OF LIGHTS",
      date: "Festive Joy",
      image: "assets/images/photo-9.jpg",
      caption: "Color-coordinated, festival lights, and uncontrollable laughter.",
      story: "From dressing up in matching festival colors to navigating crowded temple streets and sharing sweet treats, every festival is ten times more magical and fun with you around.",
      rotation: -2.4
    },
    {
      id: 10,
      title: "The Pillars of My Life: Full Family Blessing",
      tag: "OUR FAMILY ANCHOR",
      date: "November 11, 2023",
      image: "assets/images/photo-10.jpg",
      caption: "Under the grand temple tower, surrounded by the people who mean the world.",
      story: "Standing together under the temple tower with Amma and Appa. Family is our greatest treasure, and having you as the brother who leads, protects, and brings laughter to all of us is life's ultimate blessing.",
      rotation: 1.8
    }
  ],

  // Emotional Heartfelt Letter (Typewriter Section)
  letter: {
    badge: "WITH ALL MY HEART",
    title: "A Message For Naveen ❤️",
    date: "December 4",
    paragraphs: [
      "Dearest Naveen,",
      "As you celebrate another year of your extraordinary journey around the sun, I wanted to take a moment to write down what often goes unsaid in the rush of everyday life.",
      "From the scraped knees of childhood and our secret handshakes to navigating the high tides and unexpected turns of adulthood, you have been my constant North Star. You have protected me when I was vulnerable, cheered for me when I was victorious, and gently set me straight when I lost my way.",
      "You carry yourself with a rare blend of quiet strength, boundless generosity, and an infectious humor that can illuminate the darkest room. People around you are lucky to know you, but I am the luckiest of all—because I get to call you my brother.",
      "Today, I wish you everything your heart silently longs for: deep peace, roaring laughter, courageous adventures, radiant health, and grand success in every path you choose to conquer. Never forget how much you are cherished, appreciated, and loved.",
      "Happy Birthday to the one who made my childhood unforgettable and my present life so much richer."
    ],
    closing: "Forever your biggest fan and proudest sibling,",
    signature: "NAVEEN ❤️"
  },

  // Interactive Birthday Cake Section
  cake: {
    title: "Make A Birthday Wish",
    subtitle: "Close your eyes, make a silent wish from the bottom of your heart, and blow out the candles!",
    buttonBlow: "Make a Wish & Blow Candles 🕯️",
    buttonRelight: "Relight Candles 🕯️",
    wishGrantedTitle: "✨ May All Your Dreams Come True! ✨",
    wishGrantedSubtitle: "Your wish is now floating among the stars. May this year shower you with endless happiness, health, and success!"
  },

  // Final Celebration Section
  final: {
    quote: "“You Are Not Just My Brother, You Are One Of My Biggest Blessings.”",
    subtext: "Thank you for being the hero of my life's story. May this year be your greatest chapter yet!",
    replayButton: "Celebrate Again 🎊",
    hugButton: "Send Sibling Love ❤️"
  },

  // Music Settings
  music: {
    customAudioPath: "assets/audio/birthday-song.mp3",
    trackTitle: "ஆழி சூழ்ந்த உலகிலே",
    trackSub: "இவன் அண்ணன் பாதி தந்தை மீதி ❤️"
  }
};

