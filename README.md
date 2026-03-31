# 🚀 MyBusiness React App

A beginner-friendly React landing page built with **Create React App** + **Tailwind CSS**, ready to deploy on **Netlify**.

---

## 📁 Project Structure

```
src/
├── App.jsx              ← Root component (combines everything)
├── index.js             ← Entry point (mounts app to HTML)
├── index.css            ← Global styles + Tailwind imports
└── components/
    ├── Navbar.jsx       ← Top navigation bar
    ├── Hero.jsx         ← Big welcome banner
    ├── Features.jsx     ← Feature cards section
    ├── Pricing.jsx      ← Pricing plans (with toggle!)
    ├── Contact.jsx      ← Contact form
    └── Footer.jsx       ← Bottom footer
```

---

## ⚛️ React Concepts You'll Learn Here

| Concept | Where to find it |
|---|---|
| **Components** | Every `.jsx` file is a component |
| **Props** | `FeatureCard` in `Features.jsx` |
| **useState** | Toggle in `Pricing.jsx`, form in `Contact.jsx` |
| **Conditional rendering** | Success message in `Contact.jsx` |
| **Mapping lists** | Feature cards in `Features.jsx` |
| **Event handling** | `onClick`, `onChange` in forms |
| **Imports/Exports** | Every file uses `import` / `export default` |

---

## 🛠️ Getting Started

### 1. Install dependencies
```bash
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 2. Run locally
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
```

---

## 🌐 Deploy to Netlify

### Option A: Drag & Drop (Easiest!)
1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com) → Log in
3. Drag the `build/` folder into Netlify's deploy area
4. Done! Your site is live ✅

### Option B: Connect GitHub (Recommended)
1. Push this project to GitHub
2. Go to [netlify.com](https://netlify.com) → "Add new site" → "Import from Git"
3. Select your repo
4. Set build command: `npm run build`
5. Set publish directory: `build`
6. Click **Deploy** — Netlify auto-deploys on every push! 🚀

---

## ✏️ Customize It

- Change the business name: search for "MyBusiness" and replace it
- Add/remove features: edit the `features` array in `Features.jsx`
- Change colors: replace `indigo` with `blue`, `purple`, `rose`, etc.
- Add a new section: create a new component and import it in `App.jsx`

Happy coding! 🎉
