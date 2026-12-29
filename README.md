# TechBridge Intern Management Platform

## Project Overview

The **TechBridge Intern Management Platform** is a responsive web application developed for Baselink Services Limited to support internship learning and progress tracking.

The platform allows interns to explore learning programs, follow internship roadmaps, access practical tasks, complete challenges, and monitor their progress through an interactive dashboard.

It supports two learning tracks:

- Data Analytics
- Web Development

## Live Website

https://techbridge-baselink.netlify.app/

**Note:** The Netlify deployment publishes the frontend. The Express.js backend is currently configured for local development and must be deployed separately to provide live API functionality.

## Key Features

### Homepage and Navigation
- TechBridge branding and responsive navigation.
- Links to Programs, Tasks, Roadmap, Challenges, and Dashboard.
- Introduction to the internship experience and platform features.

### Programs and Internship Roadmap
- Dedicated learning program information.
- Data Analytics and Web Development learning tracks.
- Structured internship learning journey.

### Internship Tasks
- Eight practical internship tasks.
- Task descriptions and individual task details.
- Task status management:
  - Not Started
  - In Progress
  - Completed

### Intern Dashboard
- Displays intern information and internship track.
- Shows internship status.
- Displays total, completed, and remaining tasks.
- Calculates overall completion percentage.
- Includes a visual progress bar.
- Retrieves task information from the backend API.
- Supports task search, status filtering, and task details.

### Challenge Hub
- Six practical challenges across both learning tracks.
- Three Data Analytics challenges.
- Three Web Development challenges.
- Beginner, Intermediate, and Advanced difficulty levels.
- Challenge search and filtering by track and difficulty.
- Individual challenge details.

### Responsive User Interface
- Desktop, tablet, and mobile-friendly layouts.
- Consistent TechBridge branding and styling.
- Loading, API error, and empty-result handling.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript
- Fetch API
- Font Awesome
- Google Fonts

**Backend**
- Node.js
- Express.js
- CORS
- JSON-based task data storage

**Development and Deployment**
- Git and GitHub
- Netlify for frontend hosting
- Visual Studio Code

## Project Structure

```text
techbridge-task-1/
├── backend/
│   ├── data/
│   │   └── tasks.json
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── images/
│   │   └── TechBridge Logo_ Bridging Digital Learning.png
│   ├── index.html
│   ├── index.js
│   ├── programs.html
│   ├── programs.js
│   ├── tasks.html
│   ├── roadmap.html
│   ├── roadmap.js
│   ├── challenges.html
│   ├── challenges.js
│   ├── dashboard.html
│   ├── dashboard.js
│   ├── script.js
│   └── style.css
├── netlify.toml
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

Install the following:

- Node.js and npm
- Python 3
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Holumaintain/techbridge-task-1.git
cd techbridge-task-1
```

### 2. Install Backend Dependencies

Open a terminal in the project directory:

```bash
cd backend
npm install
```

### 3. Start the Backend Server

```bash
npm start
```

The backend API will run at:

`http://localhost:3000`

Keep this terminal running.

### 4. Start the Frontend

Open a second terminal in the project root directory (the `techbridge-task-1` folder):

```bash
py -m http.server 8090 --bind 127.0.0.1 --directory frontend
```

Open the application in your browser:

`http://127.0.0.1:8090/index.html`

Dashboard:

`http://127.0.0.1:8090/dashboard.html`

Keep both servers running while testing the frontend-backend integration.