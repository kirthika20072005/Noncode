# SkillForge Backend API

Spring Boot backend API for the SkillForge non-coding learning platform.

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- Maven 3.6+

### Running the Backend

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies and run**
   ```bash
   mvn spring-boot:run
   ```

3. **Alternative: Build and run JAR**
   ```bash
   mvn clean package
   java -jar target/skillforge-backend-0.0.1-SNAPSHOT.jar
   ```

## 📡 API Endpoints

### Base URL: `http://localhost:8080/api`

### Course Management
- `GET /courses` - Get all courses
- `GET /courses/{id}` - Get course by ID
- `GET /courses/category/{category}` - Get courses by category
- `GET /courses/level/{level}` - Get courses by skill level
- `GET /courses/search?query={query}` - Search courses
- `GET /courses/recommended/{userId}` - Get recommended courses
- `GET /courses/stats` - Get course statistics

### Assessment System
- `POST /assessment/submit` - Submit user assessment
- `GET /assessment/user/{userId}` - Get user's latest assessment
- `POST /assessment/retake/{userId}` - Reset user assessment

### AI Assistant
- `POST /ai-assistant/chat` - Send chat message
- `GET /ai-assistant/chat-history/{userId}` - Get chat history
- `POST /ai-assistant/quick-question` - Send quick question
- `DELETE /ai-assistant/chat-history/{userId}` - Clear chat history

## 🗄️ Database

The application uses H2 in-memory database for development.

### H2 Console Access
- URL: `http://localhost:8080/api/h2-console`
- JDBC URL: `jdbc:h2:mem:skillforge`
- Username: `sa`
- Password: `password`

## 🔧 Configuration

### Application Properties
Located in `src/main/resources/application.yml`

Key configurations:
- Server port: 8080
- Database: H2 in-memory
- CORS: Enabled for frontend (localhost:3000)
- Security: Permissive for development

### Firebase Integration
To enable Firebase authentication:
1. Add your Firebase service account key to `src/main/resources/firebase-service-account.json`
2. Update `firebase.project-id` in `application.yml`

### External APIs
Configure API keys in `application.yml`:
- LinkedIn API
- Naukri API  
- YouTube API

## 📊 Sample Data

The application automatically initializes with sample course data on startup.

Sample courses include:
- Digital Marketing Fundamentals
- UI/UX Design Mastery
- Content Writing & Copywriting
- Business Analysis Fundamentals
- And more...

## 🛠️ Development

### Project Structure
```
src/main/java/com/skillforge/
├── config/          # Configuration classes
├── controller/      # REST controllers
├── dto/            # Data transfer objects
├── model/          # JPA entities
├── repository/     # Data repositories
└── service/        # Business logic
```

### Key Features
- RESTful API design
- JPA/Hibernate for data persistence
- Spring Security for authentication
- CORS configuration for frontend integration
- Automatic data initialization
- H2 console for database inspection

## 🔒 Security

Current security configuration:
- CORS enabled for localhost:3000
- All endpoints are publicly accessible (development mode)
- Firebase JWT authentication ready (commented out)

For production:
- Enable Firebase authentication
- Configure proper CORS origins
- Add rate limiting
- Enable HTTPS

## 📝 API Documentation

Once running, API documentation will be available at:
`http://localhost:8080/api/docs`

## 🧪 Testing

Run tests with:
```bash
mvn test
```

## 🚀 Deployment

### Building for Production
```bash
mvn clean package -Pprod
```

### Docker Support (Optional)
```dockerfile
FROM openjdk:17-jdk-slim
COPY target/skillforge-backend-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java","-jar","/app.jar"]
```

## 🔧 Troubleshooting

### Common Issues

1. **Port 8080 already in use**
   - Change server port in `application.yml`
   - Or kill process using port 8080

2. **CORS errors**
   - Check frontend URL in CORS configuration
   - Ensure frontend is running on localhost:3000

3. **Database connection issues**
   - H2 console should be accessible at `/h2-console`
   - Check database URL and credentials

### Logs
Application logs will show:
- Startup information
- API request/response details
- Database operations
- Error messages

## 📞 Support

For backend-specific issues:
- Check application logs
- Verify H2 database console
- Test API endpoints with Postman/curl
- Review Spring Boot documentation 

