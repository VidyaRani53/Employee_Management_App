# Employee Management System - MERN Stack

## Overview

This is a full-stack Employee Management System built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It allows efficient management of employee records with features like CRUD operations, cloud-based image uploads, advanced search functionality, pagination, and seamless navigation using React Router.

The application consists of a React frontend for the user interface and a Node.js/Express backend for handling API requests and database interactions. The backend connects to MongoDB Atlas for secure cloud data storage.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete employee records.
- **Cloud Image Upload**: Upload employee profile images to the cloud (using Cloudinary or similar service).
- **Advanced Search**: Search employees by name, email, or other fields.
- **Pagination**: Efficiently handle large datasets with paginated results.
- **Navigation**: Smooth routing between pages using React Router.
- **RESTful APIs**: Backend provides secure endpoints for all operations.
- **Database Integration**: Uses MongoDB Atlas for persistent storage.

## Technologies Used

### Frontend
- **React.js**: For building the user interface and components.
- **React Router**: For client-side routing and navigation.
- **Axios**: For making HTTP requests to the backend API.
- **CSS**: For styling (including custom styles in `App.css` and `index.css`).
- **Other Libraries**: Potentially includes libraries like React Hooks for state management, and utilities for form handling and validation.

### Backend
- **Node.js**: Runtime environment for the server.
- **Express.js**: Web framework for building RESTful APIs.
- **MongoDB (with Mongoose)**: NoSQL database for storing employee data; Mongoose is used for schema modeling and queries (in `EmployeeModel.js`).
- **Multer/Cloudinary**: For handling file uploads (in `FileUploader.js` middleware).
- **dotenv**: For managing environment variables (e.g., MongoDB URI, cloud storage keys).
- **Other Libraries**: CORS for cross-origin requests, body-parser for parsing JSON requests.

### Database
- **MongoDB Atlas**: Cloud-hosted MongoDB instance for secure, scalable data storage.

### Development Tools
- **npm**: Package manager for installing dependencies.
- **Git**: Version control (this project is ready for GitHub upload).
- **Visual Studio Code** (or similar IDE): Assumed based on the file structure screenshot.

## Project Structure

The project is organized as a monorepo with the frontend at the root and the backend in a subfolder:

```
MERN-EMPLOYEE-APP/
├── backend/
│   ├── Controllers/
│   │   └── EmployeeController.js
│   ├── Middlewares/
│   │   └── FileUploader.js
│   ├── Models/
│   │   ├── db.js
│   │   └── EmployeeModel.js
│   ├── routes/
│   │   └── EmployeeRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── index.js
│   ├── package-lock.json
│   └── package.json
├── public/
├── src/
│   ├── components/
│   │   └── (component files, e.g., EmployeeList.js, AddEmployee.js, etc.)
│   ├── App.css
│   ├── App.js
│   ├── App.test.js
│   ├── index.css
│   ├── index.js
│   ├── logo.svg
│   ├── ReportWebVitals.js
│   ├── setupTests.js
│   └── utils/
│       └── (utility files, e.g., api.js for API calls)
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

- **Frontend**: Handles UI and API interactions (root level with `src/` and `public/`).
- **Backend**: Handles server logic, APIs, and database (in `backend/` folder).

## How Frontend Connects to Backend

The frontend connects to the backend via RESTful API calls using Axios (or fetch). 

- **API Endpoints**: The backend exposes routes defined in `backend/routes/EmployeeRoutes.js`, such as:
  - GET `/api/employees` (fetch all employees with pagination and search).
  - POST `/api/employees` (create new employee).
  - PUT `/api/employees/:id` (update employee).
  - DELETE `/api/employees/:id` (delete employee).
  - POST `/api/upload` (handle image uploads).

- **Proxy Setup (Development)**: To avoid CORS issues during local development, add a proxy in the frontend's `package.json`:
  ```
  "proxy": "http://localhost:5000"
  ```
  This allows the frontend (running on port 3000) to make requests to `/api/...` which proxy to the backend on port 5000.

- **Production**: In deployment, the backend URL would be configured via environment variables (e.g., `REACT_APP_API_URL=https://your-backend-url.com`).

- **CORS Handling**: The backend uses CORS middleware to allow requests from the frontend origin.

## How to Run the Code Locally

### Prerequisites
- Node.js (v14 or higher) and npm installed.
- MongoDB Atlas account (for database).
- Cloud storage account (e.g., Cloudinary) for image uploads.

### Steps

1. **Clone the Repository**:
   ```
   git clone https://github.com/your-username/mern-employee-app.git
   cd mern-employee-app
   ```

2. **Set Up Environment Variables**:
   - In `backend/.env`, add:
     ```
     MONGO_URI=your_mongodb_atlas_connection_string
     PORT=5000
     CLOUDINARY_CLOUD_NAME=your_cloud_name
     CLOUDINARY_API_KEY=your_api_key
     CLOUDINARY_API_SECRET=your_api_secret
     ```
     Replace with your actual credentials.

3. **Install Dependencies**:
   - For backend:
     ```
     cd backend
     npm install
     ```
   - For frontend (from project root):
     ```
     npm install
     ```

4. **Run the Backend**:
   ```
   cd backend
   npm start
   ```
   The server will run on `http://localhost:5000`.

5. **Run the Frontend**:
   ```
   cd frontend
   npm start
   ```
   The app will open in your browser at `http://localhost:3000`.

6. **Access the Application**:
   - Open `http://localhost:3000` in your browser.
   - The frontend will communicate with the backend APIs automatically.

### Testing
- Use tools like Postman to test backend APIs.
- Frontend tests can be run with `npm test` (uses Jest from Create React App).

### Deployment Notes
- Deploy backend to platforms like Heroku/Render/Vercel.
- Deploy frontend to Netlify/Vercel.
- Ensure environment variables are set in the deployment platform.

## Screenshots

- **Home Page / Employee List**:
  ![Employee List](screenshots/employee-list.png)

- **Add Employee Form**:
  ![Add Employee](screenshots/add-employee.png)

- **Edit Employee**:
  ![Edit Employee](screenshots/edit-employee.png)

- **Search and Pagination**:
  ![Search Results](screenshots/search-pagination.png)

- **Image Upload Success**:
  ![Image Upload](screenshots/image-upload.png)

Upload actual screenshots from running the app locally and replace the paths accordingly.

## Contributing

Feel free to fork the repo and submit pull requests for improvements.

## License

This project is licensed under the MIT License.