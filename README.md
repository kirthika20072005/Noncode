# SkillForge - Non-Coding Learning Platform

A comprehensive learning platform designed to help users master non-coding skills through structured courses, hands-on projects, AI-powered support, and career opportunities.

## 🚀 Features

### Core Learning System
- **Course Management**: Browse courses categorized by skill level (beginner, intermediate, advanced)
- **Personalized Assessment**: Take assessments to get customized course recommendations
- **AI Learning Assistant**: 24/7 AI support for course-related questions and guidance
- **Video Integration**: Embedded YouTube tutorials within the platform

### Practical Application
- **Hands-on Projects**: Real-world projects with step-by-step tutorials
- **Tools Download Center**: Access essential tools and software for each course
- **Mock Interviews**: Practice interviews with realistic questions and instant feedback

### Career Support
- **Job Integration**: Direct links to relevant opportunities on LinkedIn and Naukri
- **Internship Programs**: Curated internship opportunities
- **Skill-based Matching**: Jobs and projects matched to your learning path

## 🛠 Technology Stack

### Frontend
- **React.js** - Modern UI framework
- **Custom CSS** - Responsive design with smooth animations
- **React Router** - Client-side routing
- **Context API** - State management

### Backend Integration
- **Firebase** - Authentication, database, and real-time updates
- **Java APIs** - Server-side logic (backend structure ready)

### External Services
- **YouTube API** - Video content integration
- **LinkedIn/Naukri APIs** - Job listings integration

## 📚 Course Categories

- **Digital Marketing** - SEO, Social Media, Content Strategy
- **UI/UX Design** - Interface Design, User Research, Prototyping
- **Content Writing** - Copywriting, Blog Writing, SEO Writing
- **Business Analysis** - Process Mapping, Requirements Analysis
- **Project Management** - Agile, Scrum, Team Leadership
- **Data Analytics** - Excel, Visualization, KPI Analysis

## 🎯 Key Components

### Assessment System
- Multi-step questionnaire to determine interests and skill level
- Personalized course recommendations
- Progress tracking and skill mapping

### AI Assistant
- Context-aware responses based on selected courses
- Quick question templates
- Real-time chat interface with typing indicators

### Project-Based Learning
- Industry-relevant projects for each course
- Tool recommendations and tutorials
- Deliverable tracking and portfolio building

### Mock Interview System
- Role-specific interview questions
- Behavioral and technical question types
- Performance analytics and improvement suggestions

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd skillforge-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Authentication, Firestore, and Storage
   - Copy your Firebase config to `src/firebase/config.js`

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 📱 Responsive Design

The platform is fully responsive and optimized for:
- Desktop computers (1200px+)
- Tablets (768px - 1024px)
- Mobile devices (320px - 768px)

## 🎨 Design Features

- **Smooth Animations** - CSS transitions and keyframe animations
- **Modern Color Scheme** - Gradient backgrounds and consistent theming
- **Intuitive Navigation** - Clear menu structure and breadcrumbs
- **Loading States** - Engaging loading screens and progress indicators

## 🔧 Configuration

### Firebase Setup
Update `src/firebase/config.js` with your Firebase credentials:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

### API Integration
- LinkedIn API for job listings
- Naukri API for internship opportunities
- YouTube API for video content

## 📊 Project Structure

```
src/
├── components/           # React components
│   ├── Header/          # Navigation header
│   ├── Home/            # Landing page
│   ├── Courses/         # Course listing and cards
│   ├── Assessment/      # Skill assessment system
│   ├── Projects/        # Project recommendations
│   ├── Jobs/            # Job and internship listings
│   ├── Tools/           # Tools download center
│   ├── MockInterview/   # Interview practice system
│   └── AIAssistant/     # AI chat assistant
├── contexts/            # React context providers
├── data/               # Static data and mock content
├── firebase/           # Firebase configuration
└── styles/             # Global CSS styles
```

## 🌟 Key Features Implementation

### Personalization Engine
- User assessment drives course recommendations
- Learning history influences content suggestions
- Skill level determines project complexity

### AI Integration
- Context-aware responses based on current course
- Natural language processing for user queries
- Personalized learning path suggestions

### Career Integration
- Real-time job matching based on skills
- Interview preparation tailored to target roles
- Portfolio building through project completion

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- React.js community for excellent documentation
- Firebase for backend services
- All the open-source contributors who made this possible

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation wiki

---

**SkillForge** - Empowering learners to master non-coding skills and advance their careers through practical, AI-enhanced education.