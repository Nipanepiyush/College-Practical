# Practical 9: MongoDB Web Application

**Aim 9:** Write a program to connect a MongoDB database to a web app.

## Technologies Used
- **Backend:** Node.js, Express (`express`)
- **Database & ODM:** MongoDB + Mongoose (`mongoose`)
- **Config:** `dotenv` (`.env` environment variables)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` API)

## Project Structure
```text
Prcatical9/
├── .env.example
├── .gitignore
├── package.json
├── server.js               # Express server + MongoDB connection setup
├── models/
│   └── Student.js          # Mongoose Schema & Model
├── routes/
│   └── studentRoutes.js    # REST API CRUD routes (GET, POST, PUT, DELETE)
└── public/
    ├── index.html          # Web UI
    ├── style.css           # Responsive styles
    └── app.js              # Frontend fetch() integration
```

## How to Run

1. **Install dependencies:**
   ```bash
   cd Prcatical9
   npm install
   ```

2. **Configure MongoDB URI:**
   Copy `.env.example` to `.env` and set `MONGODB_URI` to either:
   - **Local MongoDB:** `mongodb://127.0.0.1:27017/college_practical9`
   - **MongoDB Atlas:** `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/college_practical9`

3. **Start the server:**
   ```bash
   npm start
   ```

4. Open `http://localhost:5000` in your browser.
