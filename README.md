# License to Work™ Landing Page

A modern, mobile-responsive, SEO-optimized landing page for Chevwell Consulting's "License to Work™" career readiness programme.

## 🌐 Live Demo
**URL:** https://dyh6i3cv8v8v.manus.space

## 📁 Project Structure

This repository contains both the frontend and backend components:

```
license-to-work-landing/          # React frontend
├── src/                          # Source code
├── public/                       # Static assets
├── index.html                    # HTML template
└── package.json                  # Dependencies

license-to-work-backend/          # Flask backend
├── src/                          # Source code
├── requirements.txt              # Python dependencies
└── run_server.py                 # Server runner
```

## 🚀 Quick Start

### Frontend Development
```bash
cd license-to-work-landing
npm install
npm run dev
```

### Backend Development
```bash
cd license-to-work-backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python run_server.py
```

### Full-Stack Deployment
1. Build frontend: `cd license-to-work-landing && npm run build`
2. Copy to backend: `cp -r dist/* ../license-to-work-backend/src/static/`
3. Run backend: `cd ../license-to-work-backend && python run_server.py`

## 🛠 Tech Stack

- **Frontend**: React.js, TailwindCSS, Vite
- **Backend**: Flask, SQLAlchemy, SQLite
- **Deployment**: Ready for Vercel, Netlify, or full-stack hosting

## 📞 Contact

**Email**: chihenryudeh@gmail.com  
**Phone**: +234 706 532 7321

---

**Built for Chevwell Consulting's License to Work™ Programme**

