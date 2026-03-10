# Smart Classroom - Quick Start Guide

## 🚀 Project Overview

Smart Classroom is a full-stack web application for managing classroom timetables.

- **Backend:** Spring Boot 3.2.5 with MongoDB
- **Frontend:** React 19.2.4
- **Database:** MongoDB

## 📋 Prerequisites

- **Java 17+** - [Download](https://www.oracle.com/java/technologies/downloads/)
- **Node.js 14+** - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or [Docker](https://hub.docker.com/_/mongo)
- **Maven** - Usually comes with Java, or [download](https://maven.apache.org/download.cgi)

## ⚡ Quick Setup (5 minutes)

### Option 1: Local Setup

#### 1. Start MongoDB
```bash
# Windows: Use MongoDB Compass or Command
mongod

# Linux/Mac
brew services start mongodb-community

# Or Docker
docker run -d -p 27017:27017 mongo:latest
```

#### 2. Start Backend
```bash
cd backend/classroom
mvn spring-boot:run
```
Backend runs on: `http://localhost:8080`

#### 3. Start Frontend
```bash
cd frontend
npm install
npm start
```
Frontend opens at: `http://localhost:3000`

### Option 2: Docker Setup

```bash
# In the root directory
docker-compose up -d
```

- Backend: `http://localhost:8080`
- MongoDB: `localhost:27017`

Open `http://localhost:3000` in browser (may need to wait for services to start)

## 📁 Project Structure

```
Smart classroom and time/
├── backend/classroom/          # Spring Boot API
├── frontend/                   # React web app
├── docker-compose.yml         # Docker configuration
└── README.md                  # Full documentation
```

## 🔌 API Endpoints

```
POST   /api/schedule/add        - Add new schedule
GET    /api/schedule/all        - Get all schedules
GET    /api/schedule/{id}       - Get schedule by ID
PUT    /api/schedule/{id}       - Update schedule
DELETE /api/schedule/{id}       - Delete schedule
```

## 📝 Adding Schedule Data

### Via Frontend
1. Go to `http://localhost:3000`
2. Click "Add Timetable"
3. Fill in: Subject, Teacher, Room, Time
4. Click "Add Schedule"

### Via API (cURL)
```bash
curl -X POST http://localhost:8080/api/schedule/add \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Mathematics",
    "teacher": "John Doe",
    "room": "101",
    "time": "9:00 AM - 10:00 AM"
  }'
```

## 🔧 Configuration

### Frontend Environment (.env)
```
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_ENV=development
```

### Backend Database (application.properties)
```properties
spring.data.mongodb.uri=mongodb://localhost:27017/classroomDB
server.port=8080
```

## 🛠️ Development Commands

### Backend
```bash
cd backend/classroom

# Build
mvn clean install

# Run tests
mvn test

# Create JAR
mvn clean package
```

### Frontend
```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## 🐛 Troubleshooting

### "Cannot connect to Backend"
- Check if backend is running: `http://localhost:8080/api/schedule/all`
- Verify MongoDB is running
- Check REACT_APP_API_URL in frontend .env

### "MongoDB Connection Error"
- Ensure MongoDB service is running
- Default connection: `mongodb://localhost:27017/classroomDB`
- Check firewall settings

### "Port Already in Use"
- Backend: Change `server.port` in `application.properties`
- Frontend: `PORT=3001 npm start`

### "npm install Fails"
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

## 📚 Detailed Documentation

- Backend: `backend/classroom/README.md`
- Frontend: `frontend/README.md`
- Complete: `README.md`

## 🚢 Production Deployment

### Build Backend JAR
```bash
cd backend/classroom
mvn clean package
java -jar target/classroom-1.0.jar
```

### Build Frontend
```bash
cd frontend
npm run build
# Deploy 'build/' folder to static hosting
```

### Using Docker
```bash
docker-compose -f docker-compose.yml up -d
```

## 📞 Support

- Check main README.md
- Review component READMEs
- Check browser console for errors
- Review backend logs: `tail -f logs/application.log`

## ✨ Features Implemented

✅ Add classroom schedules
✅ View all schedules in table format
✅ Modern, responsive UI
✅ Error handling and validation
✅ RESTful API with proper HTTP status codes
✅ MongoDB integration
✅ CORS enabled for cross-origin requests
✅ Service layer architecture
✅ Centralized API service
✅ Docker support
✅ Comprehensive documentation

## 🎯 Next Steps (Optional Enhancements)

- [ ] Add Edit and Delete functionality
- [ ] Implement user authentication
- [ ] Add search and filter features
- [ ] Schedule notifications
- [ ] Conflict detection
- [ ] Export to PDF/Excel
- [ ] Admin dashboard
- [ ] Student/Teacher portal

## 📄 License

MIT License - Feel free to use for any purpose

---

**Happy coding! 🎉**
