# Demo & Sons' presents ප්‍රාර්ථනා (Prarthana) 🎵

A beautiful, serene website for Demo & Sons' musical prayer event featuring an elegant lyrics library with magical firefly animations.

## ✨ Features

- **Calm & Peaceful Design** - Luxurious gold and black theme with peaceful aesthetics
- **Interactive Lyrics Library** - Browse, search, and filter songs by category (Slow/Fast)
- **Magical Firefly Animations** - Beautiful floating particles that respond to mouse movement
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Fullscreen Lyrics View** - Immersive reading experience with adjustable font sizes
- **Dark/Light Theme Toggle** - Switch between themes for comfort
- **Event Countdown** - Live countdown to the main event

## 🎯 Pages

- **Home** (`index.html`) - Main landing page with event information and countdown
- **Lyrics Library** (`lyrics.html`) - Complete collection of song lyrics with search and filtering

## 🚀 Live Demo

Visit the live website: [https://manula-fernando.github.io/prarthana-website/](https://manula-fernando.github.io/prarthana-website/)

## 🛠️ Technology Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Tailwind CSS + Custom CSS
- **Animations**: Custom CSS animations and JavaScript
- **Icons**: Tabler Icons
- **Fonts**: Google Fonts (Playfair Display, Montserrat)

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile phones
- Different screen orientations

## 🎨 Theme & Design

- **Primary Colors**: Calm creamy gold (#C8A882), elegant black, clean white
- **Typography**: Serif headers (Playfair Display) with sans-serif body text (Montserrat)
- **Animations**: Subtle firefly particles, smooth transitions, hover effects
- **Layout**: Clean, organized sections with proper spacing and alignment

## 🔧 Setup & Development

1. Clone the repository:
   ```bash
   git clone https://github.com/Manula-Fernando/prarthana-website.git
   cd prarthana-website
   ```

2. Open `index.html` in your browser or serve with a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

3. Visit `http://localhost:8000` to view the website

## 📂 Project Structure

```
prarthana-website/
├── index.html              # Main landing page
├── lyrics.html             # Lyrics library page
├── css/
│   └── theme.css          # Main stylesheet with animations
├── js/
│   ├── main.js            # Homepage functionality
│   ├── lyrics-page.js     # Lyrics page functionality
│   └── fireflies.js       # Firefly animation system
├── data/
│   └── lyrics.js          # Song lyrics database
├── assets/
│   └── images/            # Logo and image assets
└── README.md              # Project documentation
```

## 🎵 Adding New Songs

To add new songs to the lyrics library:

1. Open `data/lyrics.js`
2. Add new song object to the `LYRICS_DATA` array:
   ```javascript
   {
     id: 'unique-id',
     title: 'Song Title',
     session: 'slow', // or 'fast'
     lyrics: `Song lyrics here...`
   }
   ```

## 🌟 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Demo & Sons for the beautiful musical content
- The spiritual community for inspiration
- All contributors and supporters

---

**Made with ❤️ for the Demo & Sons' ප්‍රාර්ථනා event**

## Logos Placement
Put your logo images here:
```
assets/images/band-logo.png
assets/images/event-logo.png
assets/images/university-logo.png
```
They auto-load in navbar + footer. Gallery images -> `assets/images/gallery/` (create folder) and list filenames in `js/gallery.js` array.

## Lyrics Entry
Edit `data/lyrics.js` objects. Keep text (not images) for accessibility + search. Use `\n` for line breaks.

## Search
Open Mic page uses Fuse.js fuzzy search across `title` + `lyrics` fields with threshold 0.35.

## Countdown
Edit event date in `js/index.js` (EVENT_DATE).

## Add Songs
Add objects with unique `id`, `session` = `slow` | `fast` | `open` (for open mic suggested set) and `lyrics`.

## Deployment (GitHub Pages)
1. Create new GitHub repo named `yourusername.github.io` (user site) OR `prarthana` (project site). If project site, URL = `https://yourusername.github.io/prarthana/`.
2. Copy all files to repo root (or subfolder if project site).
3. Commit & push:
```
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/yourusername/prarthana.git
git push -u origin main
```
4. In repo Settings → Pages: Source = Deploy from a branch, Branch = `main` / root.
5. Wait ~1–2 minutes → site live.

For a project site under a subpath, add `<base href="/prarthana/">` inside `<head>` of each HTML page or keep links relative (already relative here, so okay).

## Custom Domain (optional)
Add `CNAME` file at root with your domain, then point DNS (CNAME) to `yourusername.github.io`.

## Enhancements Ideas
- Add service worker for offline lyrics
- Add framer-motion or GSAP animations via CDN
- Add local storage favorites
- Integrate real signup (Google Form / Airtable)

## License
Provide attribution if using third-party lyrics (ensure permission or only display permitted excerpts).
