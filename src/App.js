import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import Courses from './components/Courses/Courses';
import Assessment from './components/Assessment/Assessment';
import Jobs from './components/Jobs/Jobs';
import AIAssistant from './components/AIAssistant/AIAssistant';
import Projects from './components/Projects/Projects';
import Tools from './components/Tools/Tools';
import MockInterview from './components/MockInterview/MockInterview';
import { AuthProvider } from './contexts/AuthContext';
import { UserProvider } from './contexts/UserContext';

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate initial loading
        setTimeout(() => setLoading(false), 2000);
    }, []);

    if (loading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner"></div>
                <h2>Welcome to SkillForge</h2>
                <p>Loading your learning journey...</p>
            </div>
        );
    }

    return (
        <AuthProvider>
            <UserProvider>
                <Router>
                    <div className="App">
                        <Header />
                        <main className="main-content">
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/courses" element={<Courses />} />
                                <Route path="/assessment" element={<Assessment />} />
                                <Route path="/jobs" element={<Jobs />} />
                                <Route path="/projects" element={<Projects />} />
                                <Route path="/tools" element={<Tools />} />
                                <Route path="/mock-interview" element={<MockInterview />} />
                            </Routes>
                        </main>
                        <AIAssistant />
                    </div>
                </Router>
            </UserProvider>
        </AuthProvider>
    );
}

export default App;