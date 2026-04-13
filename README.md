# AJ — Personal Portfolio Website

> A warm, approachable personal portfolio for AJ — Full Stack Developer in Training.

Live demo: [your-username.github.io/portfolio](https://your-username.github.io/portfolio)

---

## 📁 Project Structure

```
portfolio/
├── frontend/
│   ├── index.html          ← Main HTML file
│   ├── css/
│   │   └── style.css       ← All styles (warm theme)
│   └── js/
│       └── main.js         ← Interactions & animations
├── backend/
│   └── server.js           ← Node.js + Express server
├── package.json
├── .env.example            ← Copy to .env and fill in
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start (Local Development)

### 1. Clone your repo
```bash
git clone https://github.com/YOUR_USERNAME/portfolio.git
cd portfolio
```

### 2. Install backend dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
cp .env.example .env
# Open .env and fill in your values
```

### 4. Run the server
```bash
npm run dev     # development (auto-restarts)
npm start       # production
```

Visit: `http://localhost:3000`

---

## ✏️ How to Edit the Portfolio

### Update your personal info
Open `frontend/index.html` and search for:
- `AJ` → replace with your name
- `aj@example.com` → your email
- `linkedin.com/in/aj-dev` → your LinkedIn
- `github.com/aj-dev` → your GitHub
- Project cards → update titles, descriptions, and links

### Add a new project
In `index.html`, find the `projects-grid` section and copy a `project-card` block:
```html
<div class="project-card" data-aos>
  <div class="project-img" style="background: linear-gradient(135deg, #YOUR_COLOR1, #YOUR_COLOR2);">
    <span class="project-emoji">🔧</span>
  </div>
  <div class="project-body">
    <div class="project-tags"><span>HTML</span><span>CSS</span></div>
    <h3>Your Project Name</h3>
    <p>Brief description of what this project does.</p>
    <div class="project-links">
      <a href="YOUR_LIVE_URL" class="proj-link">Live Demo →</a>
      <a href="YOUR_GITHUB_URL" target="_blank" class="proj-link ghost">GitHub ↗</a>
    </div>
  </div>
</div>
```

### Update skill levels
In `index.html`, find the skill cards and change `data-width` (0–100):
```html
<div class="skill-fill" data-width="85"></div>
```

---

## 🗄️ Database Setup

### MongoDB (recommended — free with MongoDB Atlas)
1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a cluster and get your connection string
3. Add it to `.env` as `MONGO_URI`
4. Set `DB_TYPE=mongo` in `.env`

### MySQL (alternative)
1. Install MySQL locally or use a cloud provider
2. Fill in the MySQL variables in `.env`
3. Set `DB_TYPE=mysql` in `.env`

---

## 📧 Email Setup (Contact Form Notifications)

1. Use a Gmail account
2. Enable 2FA on your Google account
3. Generate an **App Password**: Google Account → Security → App Passwords
4. Add to `.env`:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-16-char-app-password
   ```

---

## 🌐 Hosting on GitHub Pages (Frontend Only)

If you just want to host the static frontend (no backend):

1. Push your code to GitHub
2. Go to **Settings → Pages**
3. Set source to `main` branch, `/frontend` folder
4. Your site will be live at `https://YOUR_USERNAME.github.io/portfolio`

> Note: With GitHub Pages, the contact form won't submit to a server. Consider using [Formspree](https://formspree.io) as a free alternative for the form.

---

## ☁️ Full Deployment (Frontend + Backend)

Recommended free options:
- **[Railway](https://railway.app)** — Deploy Node.js + MongoDB easily
- **[Render](https://render.com)** — Free tier for Node.js apps
- **[Vercel](https://vercel.com)** — Great for frontend, supports serverless functions

---

## 🔧 Tech Stack

| Layer      | Technology                      |
|------------|---------------------------------|
| Frontend   | HTML5, CSS3, Vanilla JavaScript |
| Backend    | Node.js, Express.js             |
| Database   | MongoDB (Mongoose) or MySQL     |
| Email      | Nodemailer                      |
| Hosting    | GitHub Pages / Railway / Render |

---

## 📌 To-Do / Future Features

- [ ] Add a blog section
- [ ] Add React.js version of portfolio
- [ ] Add admin dashboard to view messages
- [ ] Add dark mode toggle
- [ ] Add more projects

---

Built with ❤️ by AJ
