# Smart Classroom Timetable Management System

A full-stack web application for managing classroom schedules efficiently using Spring Boot and React.

## Project Structure

```
Smart classroom and time/
├── backend/
│   └── classroom/           # Spring Boot backend application
│       ├── src/
│       │   ├── main/java/com/smart/classroom/
│       │   │   ├── ClassroomApplication.java
│       │   │   ├── controller/ScheduleController.java
│       │   │   ├── service/ScheduleService.java
│       │   │   ├── model/Schedule.java
│       │   │   └── repository/ScheduleRepository.java
│       │   └── resources/
│       │       └── application.properties
│       └── pom.xml
├── frontend/                # React frontend application
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddSchedule.js
│   │   │   ├── ViewSchedule.js
│   │   │   └── Navbar.js
│   │   ├── pages/
│   │   │   └── Home.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

## Prerequisites

- **Java 17+** - For running the Spring Boot backend
- **Node.js 14+** - For running the React frontend
- **MongoDB** - For the database
- **Maven** - For building the Spring Boot project

## Backend Setup

### 1. Configure MongoDB Connection

Edit `backend/classroom/src/main/resources/application.properties`:

```properties
spring.data.mongodb.uri=mongodb://localhost:27017/classroomDB
server.port=8080
```

Make sure MongoDB is running on your system.

### 2. Build and Run the Backend

```bash
cd backend/classroom

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend server will start on `http://localhost:8080`

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend

npm install
```

### 2. Run the Frontend

```bash
npm start
```

The frontend will automatically open at `http://localhost:3000`

## API Endpoints

### Schedule Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/schedule/add` | Add a new schedule entry |
| GET | `/api/schedule/all` | Get all schedule entries |
| GET | `/api/schedule/{id}` | Get a specific schedule by ID |
| PUT | `/api/schedule/{id}` | Update a schedule entry |
| DELETE | `/api/schedule/{id}` | Delete a schedule entry |

### Schedule Object Format

```json
{
  "subject": "Mathematics",
  "teacher": "John Doe",
  "room": "101",
  "time": "9:00 AM - 10:00 AM"
}
```

## Features

- ✅ Add new timetable entries
- ✅ View all schedule entries in a table format
- ✅ Modern, responsive UI
- ✅ Error handling and user feedback
- ✅ RESTful API architecture
- ✅ CORS enabled for cross-origin requests

## Troubleshooting

### Backend Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is installed and running
   - Check the connection URI in `application.properties`

2. **Port 8080 Already in Use**
   - Change the port in `application.properties`: `server.port=8081`

### Frontend Issues

1. **Can't Connect to Backend**
   - Verify the backend is running on `http://localhost:8080`
   - Check browser console for CORS error messages
   - Ensure both frontend and backend are compiled without errors

2. **npm install Fails**
   - Clear npm cache: `npm cache clean --force`
   - Delete `node_modules` folder and retry

## Build and Deploy

### Build Frontend for Production

```bash
cd frontend
npm run build
```

### Build Backend JAR

```bash
cd backend/classroom
mvn clean package
```

This creates a JAR file in the `target/` directory that can be run directly.

## Technologies Used

- **Backend**: Spring Boot 3.2.5, Spring Data MongoDB, Spring Web
- **Frontend**: React 19.2.4, Axios, React Router DOM 7.13.1
- **Database**: MongoDB
- **Build Tools**: Maven, npm

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the project repository.
