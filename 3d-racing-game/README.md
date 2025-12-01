# 🏎️ 3D Racing Game

A stunning 3D web-based racing game built with **Three.js** and **Vite**. Experience the thrill of high-speed racing with immersive 3D graphics, progressive difficulty, and a vibrant neon aesthetic.

![3D Racing Game](https://img.shields.io/badge/Three.js-v0.170-black?style=for-the-badge&logo=three.js)
![Vite](https://img.shields.io/badge/Vite-7.2.5-646CFF?style=for-the-badge&logo=vite)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

- **🎮 3D Perspective Gameplay** - Immersive camera view positioned behind your car
- **🚗 Simple Geometric Models** - All 3D cars built from basic shapes (boxes, cylinders)
- **🛣️ 4-Lane Highway** - Smooth lane switching with arrow keys
- **🤖 Smart Enemy AI** - Random lane spawning with progressive speed
- **💥 Collision Detection** - Real-time 3D bounding box intersection
- **📈 Progressive Difficulty** - Speed increases every 500 points
- **🎨 Modern UI/UX** - Glassmorphism effects, gradient animations, neon colors
- **🌫️ Atmospheric Effects** - Fog for depth perception, dynamic lighting
- **⚡ Blazing Fast** - Built with Vite for instant HMR and optimized builds

## 🎯 Controls

| Key | Action |
|-----|--------|
| **SPACE** | Start game from menu |
| **←** / **→** | Move car left/right |
| **P** | Pause/Resume |
| **ESC** | Quit to menu |
| **R** | Restart (after game over) |
| **Q** | Quit (from game over) |

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd 3d-racing-game

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) in your browser and start racing!

## 🛠️ Tech Stack

- **[Three.js](https://threejs.org/)** - 3D graphics rendering
- **[Vite](https://vitejs.dev/)** - Lightning-fast build tool
- **Vanilla JavaScript** - No framework, pure performance
- **CSS3** - Glassmorphism, gradients, animations
- **Google Fonts** - Orbitron & Exo 2

## 📦 Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The optimized build will be in the `dist/` folder, ready for deployment.

## 🌐 Deploy to Vercel

### Option 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Vercel will auto-detect Vite and deploy!

Your game will be live at `https://your-project.vercel.app` 🎉

## 🎮 Gameplay

1. **Main Menu** - Press SPACE to start
2. **Dodge Enemies** - Use arrow keys to switch lanes
3. **Survive** - Avoid collisions to keep your score climbing
4. **Level Up** - Game speed increases every 500 points

## 📂 Project Structure

```
3d-racing-game/
├── src/
│   ├── Game.js       # Main game class, scene setup, game loop
│   ├── Player.js     # Player car model and controls
│   ├── Enemy.js      # Enemy car spawning and AI
│   ├── Road.js       # 3D road, lane markers, scrolling
│   ├── UI.js         # UI overlay manager
│   ├── main.js       # Entry point
│   └── style.css     # Modern CSS styling
├── index.html        # HTML structure
├── package.json      # Dependencies
└── README.md         # You are here!
```

## 🎨 Visual Design

- **Color Palette**: Neon cyans, magentas, purples
- **Typography**: Orbitron (futuristic headers), Exo 2 (clean body text)
- **Effects**: 
  - Glassmorphism overlays
  - Gradient animations
  - Smooth transitions
  - Glow effects
  - Fog and lighting

## 🔧 Customization

### Change Colors

Edit `src/style.css` to modify the color scheme:

```css
/* Main gradient background */
background: linear-gradient(135deg, #0a0015 0%, #1a0033 50%, #0f001f 100%);

/* Title gradient */
background: linear-gradient(45deg, #ff00ff, #00ffff, #ff00ff);
```

### Adjust Difficulty

Edit `src/Game.js`:

```javascript
// Change score increment for speed increase
if (this.score % 500 === 0) {  // Change 500 to any value
  this.speedFactor++;
}

// Change enemy spawn rate
const spawnInterval = Math.max(30, 80 - this.speedFactor * 5);
```

### Modify Car Colors

Edit `src/Player.js` or `src/Enemy.js`:

```javascript
// Player car color
const bodyMaterial = new THREE.MeshStandardMaterial({ 
  color: 0xff0000  // Change to any hex color
});

// Enemy car colors
const colors = [0x0066ff, 0x00ff66, 0xff6600, 0x9900ff, 0xffff00];
```

## 🐛 Known Issues

- Collision detection is very sensitive (by design for challenge)
- Mobile controls not yet implemented (keyboard only)

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Three.js](https://threejs.org/)
- Inspired by classic arcade racing games
- Fonts from [Google Fonts](https://fonts.google.com/)

## 📸 Screenshots

### Main Menu
![3D Racing Game - Main Menu with vibrant gradient title and glassmorphism effects](screenshot-menu.png)

Beautiful gradient title with glassmorphism effects, neon colors, and clear controls guide.

---

Made with ❤️ using Three.js and Vite

**Ready to race? Run `npm run dev` and hit the gas!** 🏁
