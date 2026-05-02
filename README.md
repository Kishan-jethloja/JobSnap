# 🚀 JobSnap – Resume-Based Job Recommendation Platform

## 📌 Overview

JobSnap is a **resume-driven job recommendation platform** designed to simplify the job search process for candidates. It allows users to upload their resumes, automatically analyzes their skills, and matches them with relevant job opportunities.

---

## 🎯 Key Features

* 📄 Upload and parse resumes (PDF format)
* 🔍 Skill-based job matching system
* 📬 One-click job email feature (Premium)
* 🔐 Secure authentication using JWT
* ⚡ Automatic job data initialization (no manual seeding)
* 📊 Real-time job listing display
* 🌙 Modern dark-themed responsive UI
* 👤 Role-based access (User/Admin)

---

## 🧠 Core Functionalities

* `uploadResume()` → Upload and parse resume PDF  
* `extractSkills()` → Extract skills from resume content  
* `matchJobs()` → Match jobs based on extracted skills  
* `autoSeedJobs()` → Automatically load jobs if database is empty  
* `sendEmail()` → Send selected jobs via email (Premium feature)  

---

## 🔄 Workflow

1. User registers or logs in  
2. User uploads resume (PDF)  
3. System extracts skills from resume  
4. Jobs are fetched and matched automatically  
5. User views matched jobs  
6. Premium users can select jobs and send them via email  

---

## 🗄️ Database Design

* **Users Collection** → Stores user details and premium status  
* **Resumes Collection** → Stores PDF (Buffer) and extracted skills  
* **Jobs Collection** → Stores job listings (auto-seeded or fetched)  
* **Email Logs** → Stores email history (optional)  


---
## 🗂️ Project Structure

```bash
JobSnap/
├── README.md
├── GMAIL_SETUP.md
├── package.json
├── backend/
│   ├── package.json
│   ├── server.js                  # Express server entry point + auto-seed
│   ├── .env.example              # Environment template
│   └── src/
│       ├── data/
│       │   └── jobs.json          # Seed job listings used by auto-seed
│       ├── models/
│       │   ├── Job.js
│       │   ├── User.js
│       │   ├── Resume.js
│       │   ├── SelectedJobs.js
│       │   ├── EmailLog.js
│       │   └── GmailAuth.js
│       ├── routes/
│       │   ├── auth.js
│       │   ├── jobs.js
│       │   ├── resume.js
│       │   ├── email.js
│       │   ├── gmail.js
│       │   └── premium.js
│       ├── middleware/
│       │   ├── authMiddleware.js
│       │   └── premiumMiddleware.js
│       └── utils/
│           ├── resumeParser.js
│           ├── gmailService.js
│           └── mailer.js     
└── frontend/
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vite.config.js           
    ├── public/
    │   ├── index.html
    │   └── manifest.json
    └── src/
        ├── index.js
        ├── App.js
        ├── index.css
        ├── api/
        │   └── api.js
        ├── components/
        │   ├── Navbar.js
        │   ├── JobCard.js
        │   ├── LoadingSpinner.js
        │   └── Footer.js
        ├── context/
        │   └── AuthContext.js
        └── pages/
            ├── HomePage.js
            ├── LoginPage.js
            ├── RegisterPage.js
            ├── Dashboard.js
            ├── JobList.js
            ├── ResumeUpload.js
            ├── SelectedJobsPage.js
            ├── PremiumPage.js
            └── GmailCallback.js
```

---

## 🔗 API endpoints

- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — authenticate and receive JWT
- `GET /api/health` — health check
- `POST /api/resume/upload` — upload resume PDF and parse skills
- `GET /api/jobs` — list jobs (supports query filters)
- `GET /api/jobs/:id` — get job details
- `POST /api/premium/send-email` — send selected jobs via email (premium)
- `POST /api/gmail/connect` — Gmail OAuth connect (premium)
---


## 🚀 Quick start

1. Clone the repo and open the project folder:

```bash
git clone <repository-url> JobSnap
cd JobSnap
```

2. Start the backend (install deps and configure environment):

```bash
cd backend
npm install
# POSIX: cp .env.example .env
# PowerShell: copy .env.example .env
# Edit backend/.env and set MONGO_URI and JWT_SECRET
npm run dev
```

3. Start the frontend in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

---

## 🔐 Security Features

* JWT-based authentication  
* Password hashing using bcrypt  
* Protected routes for authorized access  


---

## 🛠️ Tech Stack

* **Frontend:** React.js, Tailwind CSS  
* **Backend:** Node.js, Express.js  
* **Database:** MongoDB (Mongoose)  
* **Authentication:** JWT  
* **File Handling:** Multer  
* **Resume Parsing:** pdf-parse  
* **Email Service:** Nodemailer  

---

## 🔮 Future Scope

* AI-based resume analysis and scoring  
* Advanced job filtering (location, salary, experience)  
* Job application tracking system   
* Mobile application support  

---

## ⭐ Conclusion

JobSnap demonstrates how modern web technologies can be used to build an **intelligent job recommendation system** that simplifies job searching, improves user experience, and provides efficient, automated solutions for career discovery.

---

Built with ❤️ using the MERN stack.

