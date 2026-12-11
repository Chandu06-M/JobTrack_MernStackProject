# JobTrack – Job Application Tracker

JobTrack is a MERN stack web application that helps users manage and track their job applications in one place.

## Features
- User registration and login
- Secure password hashing
- Add, view, update, and delete job applications
- Track application status
- Search and filter job applications
- Dashboard with application statistics

## Technologies Used
- MongoDB
- Express.js
- React.js
- Node.js
- CSS
- Axios
- JWT Authentication

## Project Structure
- `client/` – React frontend
- `server/` – Node.js and Express backend

## How to Run

### Backend
```bash
cd server
npm install
npm run dev
```

### Frontend
```bash
cd client
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Replace the example backend values with your own credentials. Never upload `.env` files to GitHub.

## Project Status
Core authentication and job application management features are implemented and tested.s