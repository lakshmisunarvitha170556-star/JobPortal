# FastHire Platform

A complete hiring platform that simulates the full job application process with separate interfaces for recruiters and candidates.

## 🚀 Features

### FastHire (Recruiter Side)
- ✅ Job posting with title, company, location, skills, and description
- ✅ Recruiter dashboard to view all posted jobs
- ✅ View applicants for each job
- ✅ Update application status (Applied → Shortlisted → Rejected)

### FastJobs (Candidate Side)
- ✅ Browse all available jobs
- ✅ Search jobs by title, company, location, or skills
- ✅ Apply for jobs with name, email, and resume link
- ✅ View application status

## 🛠️ Tech Stack

- **Frontend**: React 18 with React Router
- **Backend**: Node.js with Express
- **Database**: In-memory storage (easily replaceable with PostgreSQL)
- **HTTP Client**: Axios

## 📁 Project Structure

```
fasthire/
├── backend/
│   ├── server.js          # Express server with API endpoints
│   └── package.json       # Backend dependencies
└── frontend/
    ├── src/
    │   ├── components/    # React components
    │   │   ├── JobList.js          # Job browsing for candidates
    │   │   ├── JobForm.js          # Job posting for recruiters
    │   │   ├── ApplicationForm.js  # Job application form
    │   │   └── RecruiterDashboard.js # Recruiter management interface
    │   ├── App.js         # Main React app with routing
    │   └── index.js       # React entry point
    └── public/
        └── index.html     # HTML template
```

## 🏃‍♂️ Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation & Setup

1. **Clone and navigate to the project:**
   ```bash
   cd fasthire
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start the backend server:**
   ```bash
   cd ../backend
   npm start
   ```
   Server will run on http://localhost:5000

5. **Start the frontend (in a new terminal):**
   ```bash
   cd ../frontend
   npm start
   ```
   React app will run on http://localhost:3000

## 🎯 How to Use

### For Candidates (FastJobs):
1. Visit http://localhost:3000
2. Browse available jobs in the grid layout
3. Use the search bar to filter jobs
4. Click "Apply Now" on any job
5. Fill out the application form with your details
6. Submit your application

### For Recruiters (FastHire):
1. Visit http://localhost:3000/post-job
2. Fill out the job posting form
3. Go to http://localhost:3000/recruiter
4. Click on any posted job to view applicants
5. Update application statuses using the dropdown

## 🔗 API Endpoints

### Jobs
- `GET /api/jobs` - Get all jobs
- `POST /api/jobs` - Create a new job
- `GET /api/jobs/:id` - Get specific job
- `GET /api/jobs/search/:query` - Search jobs

### Applications
- `POST /api/jobs/:id/apply` - Apply for a job
- `GET /api/jobs/:id/applications` - Get applications for a job
- `PATCH /api/applications/:id` - Update application status

## 🎨 UI Features

- **Responsive Design**: Works on desktop and mobile
- **Modern UI**: Clean, professional interface
- **Status Indicators**: Color-coded application statuses
- **Search Functionality**: Real-time job search
- **Form Validation**: Client-side validation for all forms

## 🔧 Development

### Adding New Features
- Backend: Add routes in `server.js`
- Frontend: Create new components in `src/components/`
- Update routing in `App.js`

### Database Migration
To use PostgreSQL instead of in-memory storage:
1. Install `pg` package: `npm install pg`
2. Update `server.js` to use PostgreSQL queries
3. Set up database schema for jobs and applications

## 📊 Sample Data

The application starts with no data. Try posting some jobs first:

**Sample Job 1:**
- Title: Senior React Developer
- Company: TechCorp
- Location: New York
- Skills: React, JavaScript, Node.js
- Description: We are looking for an experienced React developer...

**Sample Job 2:**
- Title: Data Scientist
- Company: DataInc
- Location: San Francisco
- Skills: Python, Machine Learning, SQL
- Description: Join our data science team...

## 🐛 Troubleshooting

### Backend not starting
- Ensure port 5000 is available
- Check for Node.js version compatibility

### Frontend not loading
- Ensure backend is running on port 5000
- Check browser console for errors

### CORS errors
- Backend includes CORS middleware for cross-origin requests

## 🚀 Deployment

### Backend (Node.js)
```bash
cd backend
npm install --production
npm start
```

### Frontend (React)
```bash
cd frontend
npm run build
# Serve the build folder with any static server
```

## 📝 License

This project is for educational purposes.

---

**Happy Hiring! 🎉**