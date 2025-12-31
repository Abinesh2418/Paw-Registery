# 🐾 Pet Registry Application

A full-stack web application for registering, managing, and tracking pet information with user authentication. Built with Node.js, Express, MongoDB, and vanilla JavaScript.

## 📑 Table of Contents

- [Project Description](#-project-description)
- [Project Details](#-project-details)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
  - [Frontend Setup](#frontend-setup)
  - [Backend Setup](#backend-setup)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [Contact](#-contact)

---

## 📝 Project Description

The **Pet Registry Application** is a comprehensive CRUD (Create, Read, Update, Delete) web application that allows users to register their pets, view a list of all registered pets, update pet information, and delete pet records. The application features a user authentication system with secure password hashing using bcrypt.

### Key Features:
- ✨ User registration and login with secure authentication
- 📝 Add new pets with details (species, breed, gender, location, description, and photo)
- 📋 View all registered pets in an organized grid layout
- ✏️ Update existing pet information
- 🗑️ Delete pet records
- 📷 Upload and display pet photos (base64 encoding)
- 🎨 Responsive and modern UI with Bootstrap
- 🔒 Secure password storage with bcrypt hashing

---

## 📊 Project Details

### Application Workflow:
1. **User Registration/Login**: Users can create an account or log in to an existing account
2. **Pet Registration**: Once logged in, users can register their pets by filling out a form with pet details
3. **View Pet List**: All registered pets are displayed in a card-based grid layout
4. **Update Pet Details**: Users can edit and update information for any registered pet
5. **Delete Pet**: Users can remove pets from the registry

### Database Collections:
- **user_details**: Stores user information (username, email, hashed password)
- **pets**: Stores pet information (species, breed, gender, location, description, photo)

---

## 🛠 Tech Stack

### Backend:
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database for storing user and pet data
- **bcrypt** - Password hashing library for secure authentication
- **body-parser** - Middleware for parsing request bodies

### Frontend:
- **HTML5** - Markup language
- **CSS3** - Styling with custom styles
- **Bootstrap 5** - CSS framework for responsive design
- **JavaScript (ES6)** - Client-side scripting
- **Font Awesome** - Icon library

### Development Tools:
- **nodemon** - Auto-restart server during development
- **MongoDB Compass** - MongoDB GUI (recommended)

---

## 🚀 Getting Started

### Prerequisites:
> **Note:** See [requirements.txt](requirements.txt) for detailed system requirements and dependencies.

- Node.js (v14 or higher)
- MongoDB installed and running locally
- npm (Node Package Manager)

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Serve the frontend files:**
   
   The frontend files are static HTML/CSS/JS files. You can:
   - Open `entry.html` directly in a browser, or
   - Use a local server like Live Server (VS Code extension), or
   - The backend Express server will automatically serve these files from the `frontend` folder

3. **Access the application:**
   - Entry page: `http://localhost:3000/entry.html`
   - Home/Pet Registration: `http://localhost:3000/home.html`
   - Login: `http://localhost:3000/login.html`
   - Register: `http://localhost:3000/register.html`
   - Pet List: `http://localhost:3000/petlist.html`
   - Update Pet: `http://localhost:3000/update.html`

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Ensure MongoDB is running:**
   ```bash
   # On Windows (if MongoDB is installed as a service)
   net start MongoDB
   
   # Or run manually
   mongod
   ```

4. **Start the development server:**
   ```bash
   # For development with auto-reload
   npm run dev
   
   # Or for production
   npm start
   ```

5. **Server will start on:**
   ```
   http://localhost:3000
   ```

### Database Setup

The application will automatically:
- Connect to MongoDB at `mongodb://localhost:27017`
- Create a database named `petRegistry`
- Create collections `user_details` and `pets` as needed

---

## 📁 Project Structure

```
NOSQL-PROJECT/
│
├── backend/
│   ├── server.js              # Main Express server with pet CRUD APIs
│   ├── auth.js                # User authentication routes (register/login)
│   └── package.json           # Backend dependencies and scripts
│
├── frontend/
│   ├── entry.html             # Landing/entry page
│   ├── home.html              # Pet registration form
│   ├── login.html             # User login page
│   ├── register.html          # User registration page
│   ├── petlist.html           # Display all pets page
│   ├── petlist.js             # Pet list rendering logic
│   ├── update.html            # Update pet information page
│   ├── updated-petlist.js     # Updated pet list logic
│   └── css/
│       ├── bootstrap.min.css  # Bootstrap framework
│       └── style.css          # Custom styles
│
├── README.md                  # Project documentation
├── requirements.txt           # System requirements and dependencies
└── .gitignore                 # Git ignore configuration
```

### Key Files:
- **server.js**: Main backend server handling pet CRUD operations (Create, Read, Update, Delete)
- **auth.js**: Authentication server handling user registration and login
- **home.html**: Pet registration form with photo upload
- **petlist.html**: Grid display of all registered pets with delete functionality
- **update.html**: Form for updating existing pet information
- **style.css**: Custom styling for responsive and modern UI

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve this project:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/YourFeature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some feature'`)
5. Push to the branch (`git push origin feature/YourFeature`)
6. Open a Pull Request

### Areas for Improvement:
- Add user session management with JWT
- Implement pet ownership (link pets to specific users)
- Add search and filter functionality
- Implement image upload to cloud storage (Cloudinary, AWS S3)
- Add pagination for pet list
- Improve error handling and validation
- Add unit and integration tests

---

## 📬 Contact

For any queries or suggestions, feel free to reach out:

- 📧 **Email:** abineshbalasubramaniyam@gmail.com
- 💼 **LinkedIn:** [linkedin.com/in/abinesh-b-1b14a1290/](https://linkedin.com/in/abinesh-b-1b14a1290/)
- 🐙 **GitHub:** [github.com/Abinesh2418](https://github.com/Abinesh2418)