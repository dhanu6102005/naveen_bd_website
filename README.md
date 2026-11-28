# 🎂 Ultimate Midnight Luxury Birthday Surprise Website

> A stunning, modern, premium, and deeply emotional interactive celebration website created for a beloved brother whose birthday is **December 4**.

---

## ✨ Features & Highlights

1. **Midnight Luxury & Multi-Theme Backgrounds**:
   - **New Default Theme**: **Royal Sapphire Blue & Golden Glow** (`#0a1435` -> `#1d3978`) — a rich, vibrant, majestic celebration atmosphere (no more dull pitch black!).
   - **Interactive Live Theme Switcher (🎨 Background)**: Floating palette button letting you switch between **6 luxury color themes** instantly in real time:
     - 🌟 **Royal Sapphire**: Majestic deep ocean blue + glowing gold
     - 🔮 **Velvet Purple**: Royal vibrant violet + gold
     - 🌌 **Cosmic Aurora**: Luminous indigo + cyan starlight
     - 🍷 **Ruby Wine**: Deep burgundy + rose gold
     - 💎 **Emerald Jade**: Midnight forest emerald + gold
     - 👑 **Classic Midnight**: Deep cosmic dark edition
   - Remembers your chosen theme automatically via `localStorage`.

2. **Full-Screen Welcome / Hero Section**:
   - Animated golden dust particles and twinkling celestial stars.
   - 3D floating interactive gift box with ribbon and bow.
   - Shimmering heading: *"Something Special Is Waiting For You, Naveen..."*
   - Subtitle: *"A little surprise for someone who makes life special."*
   - Animated button: **"Open Your Surprise 🎁"** which unhooks the ribbon, opens the box with golden rays, starts background music, and smoothly reveals the celebration hub.

3. **Live Countdown Timer to December 4**:
   - Displays live **Days**, **Hours**, **Minutes**, and **Seconds**.
   - Elegant glassmorphic countdown cards with glowing pulse animations on every second.
   - Automatically detects if today is December 4th and displays: **"TODAY IS YOUR SPECIAL DAY!"**.
   - Quick **"Save Dec 4 to Google Calendar"** & **"Share on WhatsApp"** action buttons.

4. **Birthday Celebration Section**:
   - Grand animated heading: **"HAPPY BIRTHDAY, NAVEEN! 🎉"** with metallic golden shimmer sweep.
   - **Interactive Pop-the-Balloon Feature 🎈**: Click any floating balloon to pop it with realistic sound, golden confetti, and celebratory pop-up wishes!
   - Heartfelt opening message honoring Naveen.

5. **Memories Scrapbook Gallery**:
   - Modern scrapbook polaroids with authentic tilt angles, washi tape accents, and corner pins.
   - 6 crafted memories highlighting brotherly milestones.
   - Interactive full-screen Lightbox with zoom, story descriptions, previous/next navigation, keyboard shortcuts (`Esc`, `←`, `→`), and an interactive **"Love This"** button that rains floating hearts across the screen.

6. **Why Naveen Is The Greatest Brother (6 Tribute Cards)**:
   - Interactive tribute cards celebrating his qualities: *The Fearless Protector*, *King of Inside Jokes*, *My Lifelong Role Model*, *Partner In Crime*, *Calm in Every Storm*, and *My Greatest Blessing*.
   - Tap any card to hear chimes and trigger celebration hearts!

7. **A Message For Naveen ❤️ (Typewriter Letter)**:
   - Royal wax-sealed parchment letter card addressed to Naveen.
   - Authentic typewriter effect revealing the letter letter-by-letter with subtle typing sound.
   - Interactive controls: **Pause / Resume**, **Skip to End**, and **Replay Letter**.

8. **Interactive 3D Birthday Cake**:
   - Multi-tiered 3D luxury cake with realistic glowing candles and flickering flames.
   - Interactive **"Make a Wish & Blow Candles 🕯️"** button (or click directly on the cake).
   - Blows out flames, generates realistic rising smoke puffs, explodes confetti & fireworks, and reveals: *"✨ May all your dreams come true! ✨"*.
   - Includes a **"Relight Candles 🕯️"** button to experience it again.

9. **Background Music Player**:
   - Floating luxury music widget with Play/Pause, Mute/Unmute, and Volume Slider.
   - Animated live equalizer bars that dance when music is playing.
   - Dual audio engine: built-in procedural Web Audio API synthesizer + custom MP3 support.

10. **Final Surprise Section**:
    - Dramatic final screen with glowing typography:
      > *“You Are Not Just My Brother, You Are One Of My Biggest Blessings.”*
    - **"Celebrate Again 🎊"** button that replays full-screen fireworks, confetti cannons, and fanfare audio.
    - **"Send Sibling Love ❤️"** & **"Share on WhatsApp 📲"** buttons.

---

## 🚀 How to Run the Website

### Option 1: Instant View (No Installation Required)
Simply double-click `index.html` in your file explorer to open it directly in Google Chrome, Microsoft Edge, Mozilla Firefox, or Safari!

### Option 2: Run with Local Node Server
You can also run the included lightweight zero-dependency server:
```bash
npm start
```
Then open your browser at:
`http://localhost:3000`

---

## 🎨 How to Personalize for Your Brother

Everything is organized cleanly in `assets/js/config.js`!

### 1. Change Your Brother's Name
Open `assets/js/config.js` and edit:
```javascript
brotherName: "Alex", // Put your brother's name or nickname here
siblingName: "Your Sibling ❤️", // Put your name here
```

### 2. Replace Photos with Real Pictures
1. Drop your favorite photos (PNG or JPG) into the `assets/images/` folder (for example: `pic1.jpg`, `pic2.jpg`, etc.).
2. In `assets/js/config.js`, update the `image` paths under the `memories` array:
```javascript
{
  id: 1,
  title: "Childhood Adventures",
  image: "assets/images/pic1.jpg", // <--- your photo here
  caption: "From toy car races to building big dreams together.",
  story: "Your personal story here..."
}
```

### 3. Add Your Preferred Song
1. Put any MP3 song in `assets/audio/birthday-song.mp3`.
2. The website will automatically detect and play your song when you open the surprise!
3. Alternatively, click the upload button in the floating music player on the website to test any song instantly.

### 4. Edit the Heartfelt Letter
In `assets/js/config.js`, simply customize the sentences inside `letter.paragraphs` to share your own favorite memories and personal wishes!

