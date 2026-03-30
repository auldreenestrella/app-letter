# 🎓 Letters of Appreciation v2 — PCU ICT Department

A cinematic, luxury appreciation letter website for 5 ICT teachers at Philippine Christian University.

---

## ✨ What's New in v2

| Feature | Details |
|---|---|
| 🎬 Envelope animation | Gold envelope flap opens, wax seal cracks, letter rises out on login |
| 🌸 Falling petals | Ambient golden petals drift down on both pages |
| 🕯️ Candle ambiance | Two animated candles with realistic flame flicker + glow on login page |
| 📜 Royal scroll | Letter unrolls from a wooden rod top + bottom with cinematic animation |
| ✍️ Script signature | Handwritten Dancing Script font for the letter closing |
| 🔗 PCU email → letter | Entering your PCU email now routes you directly to YOUR letter |

---

## 🔑 Credentials

### Teacher Credential Login
| Teacher | Login Code |
|---|---|
| Micah Regaspi | `Micah Regaspi - CP` |
| Jeanelle Relacion | `Jeanelle Relacion - Research` |
| Charlene Bayot | `Charlene Bayot - IP` |
| Melisa Cabasi | `Melisa Cabasi - FP` |
| Maureen Sylon | `Maureen Sylon - CP` |

> Case-insensitive. Spaces trimmed automatically.

### PCU Email Login
Each teacher has a mapped PCU email in `src/data/teachers.js`. Update the `pcuEmail` field to match their real addresses. When a teacher signs in with Firebase using their PCU email, they are routed to their specific letter automatically.

**Important:** If a PCU email is not in the teacher list, login is rejected with a clear error.

---

## 🛠️ Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Firebase
1. Go to [Firebase Console](https://console.firebase.google.com/) → Create project
2. Enable **Authentication → Email/Password**
3. Add each teacher's PCU email as a Firebase Auth user (Authentication → Users → Add user)
4. Copy your Firebase config into `src/lib/firebase.js`

### 3. Update PCU emails
Open `src/data/teachers.js` and set each teacher's real `pcuEmail`:
```js
pcuEmail: 'real.name@pcu.edu.ph',
```

### 4. Run
```bash
npm run dev        # Development
npm run build      # Production build → dist/
```

---

## 📁 Structure
```
src/
├── components/
│   ├── Candle.jsx              # Animated candle with flame + glow
│   ├── EnvelopeAnimation.jsx   # Full-screen envelope opening sequence
│   └── FallingPetals.jsx       # Ambient falling petal particles
├── data/
│   ├── teachers.js             # All teacher credentials + colors
│   └── letters.js              # All 5 letter texts
├── lib/
│   └── firebase.js             # Firebase config (fill in your values)
├── pages/
│   ├── LoginPage.jsx           # Login with candles + petals
│   └── LetterPage.jsx          # Royal scroll letter page
├── App.jsx
├── main.jsx
└── index.css                   # All global styles + animations
```

---

## ✏️ Customizing

**Edit letter content:** `src/data/letters.js`  
**Change teacher colors:** `src/data/teachers.js` → `sealColor` field  
**Add a teacher:** Add to both `teachers.js` and `letters.js`  
**Change fonts:** `index.html` Google Fonts import + `tailwind.config.js`

---

## 🚀 Deploy

```bash
# Firebase Hosting
npm install -g firebase-tools
firebase login
firebase init hosting   # Public dir: dist, SPA: yes
npm run build
firebase deploy
```
