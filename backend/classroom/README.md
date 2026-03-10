# Smart Classroom Backend API

Spring Boot REST API for managing classroom timetables.

## Prerequisites

- **Java 17+**
- **Maven 3.6+**
- **MongoDB** (local or remote)

## Project Structure

```
classroom/
├── src/
│   ├── main/
│   │   ├── java/com/smart/classroom/
│   │   │   ├── ClassroomApplication.java - Main Spring Boot entry point
│   │   │   ├── controller/
│   │   │   │   └── ScheduleController.java - REST API endpoints
│   │   │   ├── service/
│   │   │   │   └── ScheduleService.java - Business logic layer
│   │   │   ├── model/
│   │   │   │   └── Schedule.java - MongoDB document model
│   │   │   └── repository/
│   │   │       └── ScheduleRepository.java - Data access layer
│   │   └── resources/
│   │       ├── application.properties - Default configuration
│   │       ├── application-dev.properties - Development configuration
│   │       └── application-prod.properties - Production configuration
│   └── test/ - Unit and integration tests
├── pom.xml - Maven configuration
├── Dockerfile - Container configuration
└── README.md
```

## Quick Start

### 1. Configuration

Edit `src/main/resources/application.properties`:

```properties
spring.data.mongodb.uri=mongodb://localhost:27017/classroomDB
server.port=8080
```

### 2. Build

```bash
mvn clean install
```

### 3. Run

```bash
mvn spring-boot:run
```

Or use a specific profile:

```bash
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=dev"
```

### 4. Run as JAR

```bash
mvn clean package
java -jar target/classroom-1.0.jar
```

## API Endpoints

### Base URL
```
http://localhost:8080/api/schedule
```

### Endpoints

#### Add Schedule
- **POST** `/add`
- **Body:**
```json
{
  "subject": "Mathematics",
  "teacher": "John Doe",
  "room": "101",
  "time": "9:00 AM - 10:00 AM"
}
```
- **Response:** `201 Created`

#### Get All Schedules
- **GET** `/all`
- **Response:** `200 OK`
```json
[
  {
    "id": "60d5ac50e8b4d6c3a8e2f8b1",
    "subject": "Mathematics",
    "teacher": "John Doe",
    "room": "101",
    "time": "9:00 AM - 10:00 AM"
  }
]
```

#### Get Schedule by ID
- **GET** `/{id}`
- **Response:** `200 OK`

#### Update Schedule
- **PUT** `/{id}`
- **Body:** Same as Add Schedule
- **Response:** `200 OK`

#### Delete Schedule
- **DELETE** `/{id}`
- **Response:** `204 No Content`

## Configuration Profiles

### Development Profile
```bash
mvn spring-boot:run -Dspring.profiles.active=dev
```

Uses `application-dev.properties` with DEBUG logging enabled.

### Production Profile
```bash
mvn spring-boot:run -Dspring.profiles.active=prod
```

Uses `application-prod.properties` with WARN logging.

## Database Setup

### Local MongoDB

1. Install MongoDB
2. Start MongoDB:
   ```bash
   # Windows
   mongod
   
   # Linux/Mac
   brew services start mongodb-community
   ```

### Docker Container

```bash
docker run -d \
  --name classroom-mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_DATABASE=classroomDB \
  mongo:latest
```

## Docker Deployment

```bash
# Build image
docker build -t classroom-backend:latest .

# Run container
docker run -d \
  --name classroom-backend \
  -p 8080:8080 \
  -e SPRING_DATA_MONGODB_URI=mongodb://host.docker.internal:27017/classroomDB \
  classroom-backend:latest
```

## Testing

```bash
mvn test
```

## Troubleshooting

### Connection Refused
- Ensure MongoDB is running
- Check the connection URI in `application.properties`

### Port Already in Use
- Change port in `application.properties`:
  ```properties
  server.port=8081
  ```

### Build Failure
- Ensure Java 17+ is installed: `java -version`
- Clear Maven cache: `mvn clean`
- Rebuild: `mvn install`

## Environment Variables

For production deployment, you can set:

```bash
MONGODB_URI=mongodb://user:password@host:27017/classroomDB
SERVER_PORT=8080
SPRING_PROFILES_ACTIVE=prod
```

## License

MIT License

## Support

For issues, please check the main project README or create an issue in the repository.
