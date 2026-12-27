# FSWD Practicals 🚀

Welcome to my **FSWD Practicals Repository**! This repository contains a collection of web development and application development projects created as part of my practical learning journey.

The projects demonstrate my understanding of frontend development, responsive web design, JavaScript, ReactJS, React Native and API integration.

---

## 📚 Repository Overview

| Practical | Project Title | Technologies Used | Folder |
|:---:|---|---|---|
| 01 | Explore Incredible India Webpage | HTML5, CSS3, Bootstrap 5, AOS | `Project1` |
| 02 | Personal Developer Portfolio | HTML5, CSS3, JavaScript, Bootstrap, Lottie | `Project2` |
| 03 | Mobile Chat Module | React Native, Expo SDK 58 | `Project3` |
| 04 | Simple Login Form | ReactJS, JavaScript, CSS, Vite | `Project4/login-form` |
| 05 | Weather Forecast Mobile App | React Native, Expo, Open-Meteo API | `Project5` |
| 06 | Calculator Mobile App | React Native, Expo SDK 58 | `Project6` |
| 07 | JWT Login System | ReactJS, Vite, Firebase Auth, JWT | `Project7` |
| 08 | User Management System | ReactJS, Vite, CSS3 | `Project8` |
| 09 | MongoDB Web Application | Node.js, Express, Mongoose, MongoDB | `Project9` |

---

## 🌐 Practical 1: Explore Incredible India Webpage

**Aim:** To create a responsive webpage using HTML5 and Bootstrap 5.

### Technologies Used
- HTML5
- CSS3
- Bootstrap 5.3.3
- Bootstrap Icons
- Google Fonts (Poppins)
- AOS Animation Library

### Key Features
- Responsive navigation bar with glassmorphism effect.
- Full-screen hero section.
- Popular Indian destinations showcase.
- Indian food and cuisine section.
- Animated statistics counter.
- Timeline section.
- Contact section.
- Scroll animations.

### Project Structure
```text
Project1/
├── Practical1.html
├── style.css
└── assets/
    ├── taj-mahal.png
    ├── goa.png
    ├── jaipur.png
    ├── kerala.png
    ├── ladakh.png
    ├── varanasi.png
    ├── biryani.png
    ├── chicken.png
    ├── dosa.png
    └── jamun.png
```

### How to Run
1. Navigate to the `Project1` folder.
2. Open `Practical1.html` in your browser.
3. Alternatively, use VS Code Live Server.

---

## 💻 Practical 2: Personal Developer Portfolio

**Aim:** To design and develop a personal portfolio website showcasing my skills, projects and professional profile.

### Technologies Used
- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3.3
- Font Awesome 6.5.0
- Google Fonts (Poppins)
- Lottie Animations

### Key Features
- Responsive navigation bar with mobile menu.
- Personal introduction and profile section.
- Downloadable CV.
- Social media integration.
- Animated statistics panel.
- About Me section with Lottie animation.
- Skills showcase.
- Projects portfolio featuring:
  - Messinfohub
  - Amazon Clone
  - Sn!ppet
- Scroll-reveal animations using IntersectionObserver.
- Contact section.

### Project Structure
```text
Project2/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── profile image
    ├── PIYUSH NIPANE.docx
    └── project preview images
```

### How to Run
1. Navigate to the `Project2` folder.
2. Open `index.html` in your browser.
3. Alternatively, use VS Code Live Server.

---

## 💬 Practical 3: Mobile Chat Module

**Aim:** To build a Chat module using React Native and Expo Go (SDK 58).

### Technologies Used
- React Native 0.88.2
- React 19.3.0
- Expo SDK 58
- JavaScript
- Expo Vector Icons
- React Native Safe Area Context

### Key Features
- Clean white & green mobile chat interface.
- Chats list with live search bar and filter chips (`All`, `Unread`, `Favorites`).
- Individual chat screen with incoming/outgoing message bubbles, timestamps, and simulated typing + auto-replies.
- Quick emoji & file tray, long-press message deletion, and New Chat modal.

### Project Structure
```text
Project3/
├── App.js
├── app.json
├── index.js
├── package.json
└── src/
    ├── data/
    │   └── mockChats.js
    └── components/
        ├── Avatar.jsx
        ├── ChatDetailScreen.jsx
        ├── ChatsListScreen.jsx
        └── NewChatModal.jsx
```

### How to Run

```bash
cd Project3
npm install
npx expo start
```

---

## 🔐 Practical 4: Simple Login Form

**Aim:** To create a simple Login Form using ReactJS.

### Technologies Used
- React 19
- JavaScript
- CSS3
- Vite
- React Hooks (`useState`)

### Key Features
- Clean and minimal login interface.
- Controlled username and password inputs.
- State management using `useState`.
- Input handling using `onChange`.
- Form submission using `onSubmit`.
- Empty-field validation.
- Login success alert.
- Responsive login card.

### Project Structure
```text
Project4/
└── login-form/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    └── package.json
```

### How to Run

```bash
cd Project4/login-form
npm install
npm run dev
```

Open the local development URL displayed in your terminal.

---

## 🌦️ Practical 5: Weather Forecast Mobile App

**Aim:** To develop a mobile Weather Application using REST APIs to retrieve and display real-time weather information.

### Technologies Used
- React Native 0.88.1
- React 19.3.0
- Expo SDK 58
- JavaScript
- Expo Linear Gradient
- React Native SVG
- Expo Vector Icons
- Open-Meteo Geocoding API
- Open-Meteo Forecast API

### Key Features
- Modern dark-themed mobile interface.
- Gradient backgrounds with amber lighting effects.
- Custom SVG weather illustrations.
- Live temperature display in Celsius and Fahrenheit.
- City search functionality.
- Quick city selection.
- Wind speed and humidity information.
- Sunrise and sunset timings.
- Horizontal hourly weather forecast.
- Five-day weather forecast.
- Atmospheric information:
  - Atmospheric pressure
  - Sunrise and sunset
  - Geographic coordinates
- API integration using Open-Meteo.
- No API key required.

### Project Structure
```text
Project5/
├── App.js
├── app.json
├── index.js
├── package.json
└── src/
    ├── services/
    │   └── weatherApi.js
    └── components/
        ├── WeatherIllustration.jsx
        └── BottomNav.jsx
```

### How to Run

```bash
cd Project5
npm install
npx expo start
```

Use Expo Go to run the application on your mobile device.

---

## 🧮 Practical 6: Calculator Mobile App

**Aim:** To create a simple Calculator application using React Native and Expo Go (SDK 58).

### Technologies Used
- React Native 0.88.2
- React 19.3.0
- Expo SDK 58
- JavaScript
- Expo Linear Gradient
- Expo Vector Icons
- React Native Safe Area Context

### Key Features
- Dark teal-to-black gradient display panel with right-aligned expression and comma-formatted result.
- Circular 5×4 keypad with `AC`, `+/-`, `%`, `+`, `−`, `×`, `÷`, `.`, `0–9`, and `=`.
- Extra scientific tools toggle (`x²`, `√x`, and backspace `⌫`).
- Slide-up Calculation History modal to view, reuse, or clear previous calculations.
- Safe division-by-zero handling (`Error`) and floating-point precision cleanup.

### Project Structure
```text
Project6/
├── App.js
├── app.json
├── index.js
├── package.json
└── src/
    ├── components/
    │   ├── CalcButton.jsx
    │   └── HistoryModal.jsx
    └── utils/
        └── calculatorEngine.js
```

### How to Run

```bash
cd Project6
npm install
npx expo start
```

Scan the QR code in Expo Go (SDK 58) to run on Android or iOS.

---

## 🔑 Practical 7: Login System with JWT & Firebase Authentication

**Aim:** To develop a Login System with JWT authentication using React, Vite, and Firebase Authentication.

### Technologies Used
- React 19
- JavaScript
- Vite
- Firebase Authentication (`firebase`)
- CSS3
- Base64URL JWT Decoder

### Key Features
- Sign In and Create Account forms with password visibility toggle and validation.
- Firebase Email/Password authentication (`signInWithEmailAndPassword`, `createUserWithEmailAndPassword`) and Google Sign-In (`signInWithPopup`).
- Automatic Firebase ID Token (JWT) retrieval via `getIdToken()` and manual refresh via `getIdToken(true)`.
- Protected Dashboard with color-coded raw JWT display (`Header.Payload.Signature`), decoded JSON claims, token expiry status, and a Protected API Authorization simulator (`Authorization: Bearer <jwt>`).
- Optional Local JWT Demo mode when `.env` credentials are not yet configured.

### Project Structure
```text
Project7/
├── .env.example
├── index.html
├── package.json
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── AuthForm.jsx
    │   └── Dashboard.jsx
    ├── firebase/
    │   └── config.js
    └── utils/
        └── jwt.js
```

### How to Run

```bash
cd Project7
npm install
# Copy .env.example to .env and add your Firebase Web App credentials
npm run dev
```

---

## 👥 Practical 8: Admin Panel — User Management System

**Aim:** To build a User Management System using ReactJS.

### Technologies Used
- React 19
- JavaScript
- Vite
- CSS3 (Container Queries, Grid, Native `<dialog>`)
- `localStorage` Persistence

### Key Features
- Admin Panel layout with dark sidebar navigation, notification popover, and profile header.
- 4 live KPI summary cards (`Total Users`, `Active Users`, `Inactive Users`, `Administrators`).
- Real-time search by name, email, or department, plus Role (`Super Admin`, `Editor`, `Moderator`, `User`) and Status (`Active`, `Inactive`) filters.
- Sortable users table with row selection checkboxes, bulk actions (`Activate`, `Deactivate`, `Delete Selected`), pagination, and responsive mobile stacked cards.
- Add/Edit user modal and Delete confirmation modal using native HTML `<dialog>` elements.
- Custom vector crown SVG favicon matching the sidebar brand icon.

### Project Structure
```text
Project8/
├── index.html
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── initialUsers.js
    └── components/
        ├── ConfirmDeleteModal.jsx
        ├── Sidebar.jsx
        ├── UserFormModal.jsx
        └── UserTable.jsx
```

### How to Run

```bash
cd Project8
npm install
npm run dev
```

---

## 🗄️ Practical 9: MongoDB Web Application

**Aim:** To connect a MongoDB database to a web application using Node.js, Express, and Mongoose.

### Technologies Used
- Node.js & Express
- MongoDB & Mongoose
- `dotenv`
- HTML5, CSS3, Vanilla JavaScript (`fetch` API)

### Key Features
- Live MongoDB connection health badge with retry support (`/api/health`).
- Full REST CRUD operations (`GET`, `POST`, `PUT`, `DELETE` on `/api/students`).
- Mongoose schema validation and duplicate Roll No / Email checks.
- Responsive student records table with live search.

### Project Structure
```text
Project9/
├── .gitignore
├── package.json
├── server.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
└── public/
    ├── index.html
    ├── style.css
    └── app.js
```

### How to Run

```bash
cd Project9
npm install
# Create .env with MONGODB_URI
npm start
```

---

## 🛠️ Skills Demonstrated

Through these practicals, I have worked with:

- **Frontend Development:** HTML5, CSS3, Bootstrap, Vite.
- **Programming:** JavaScript and ReactJS.
- **Mobile App Development:** React Native and Expo (SDK 58).
- **Authentication & Security:** Firebase Authentication and JWT token inspection.
- **API Integration & State:** REST APIs, JSON data handling, CRUD dashboards, and `localStorage`.
- **UI/UX Development:** Responsive layouts, animations, native `<dialog>` modals, and modern interfaces.
- **Development Tools:** VS Code, Git and GitHub.

---

## 📈 Learning Journey

This repository represents my continuous learning and practical implementation of web and application development concepts.

Each practical focuses on understanding a particular technology and applying it through hands-on development.

---

## 👨‍💻 Author

**Piyush Nipane**

Aspiring Software Engineer | Web Developer | AR/VR Developer

- GitHub: https://github.com/Nipanepiyush
- LinkedIn: https://www.linkedin.com/in/piyush-nipane-26b401332/.

---

⭐ If you find this repository useful, consider giving it a star!
