import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import CourseCard from '../Courses/CourseCard';
import { coursesData } from '../../data/coursesData';

const Home = () => {
    const [featuredCourses, setFeaturedCourses] = useState([]);
    const [stats, setStats] = useState({
        totalCourses: 0,
        totalStudents: 0,
        completionRate: 0
    });

    useEffect(() => {
        // Load featured courses (first 6)
        setFeaturedCourses(coursesData.slice(0, 6));

        // Set platform stats
        setStats({
            totalCourses: coursesData.length,
            totalStudents: 15420,
            completionRate: 94
        });
    }, []);

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1 className="hero-title">
                            Master <span className="gradient-text">Non-Coding Skills</span>
                            <br />with AI-Powered Learning
                        </h1>
                        <p className="hero-description">
                            Unlock your potential with our comprehensive platform featuring
                            personalized courses, AI assistance, mock interviews, and direct
                            job connections - all completely free.
                        </p>
                        <div className="hero-actions">
                            <Link to="/assessment" className="btn btn-primary">
                                Start Learning Journey
                            </Link>
                            <Link to="/courses" className="btn btn-secondary">
                                Explore Courses
                            </Link>
                        </div>
                    </div>
                    <div className="hero-visual">
                        <div className="floating-cards">
                            <div className="floating-card card-1">
                                <span className="card-icon">◈</span>
                                <span className="card-text">Design</span>
                            </div>
                            <div className="floating-card card-2">
                                <span className="card-icon">◆</span>
                                <span className="card-text">Marketing</span>
                            </div>
                            <div className="floating-card card-3">
                                <span className="card-icon">◇</span>
                                <span className="card-text">Writing</span>
                            </div>
                            <div className="floating-card card-4">
                                <span className="card-icon">◎</span>
                                <span className="card-text">Business</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-number">{stats.totalCourses}+</div>
                            <div className="stat-label">Expert Courses</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">{stats.totalStudents.toLocaleString()}+</div>
                            <div className="stat-label">Active Learners</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">{stats.completionRate}%</div>
                            <div className="stat-label">Success Rate</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">24/7</div>
                            <div className="stat-label">AI Support</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Courses */}
            <section className="featured-courses">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Featured Courses</h2>
                        <p className="section-description">
                            Start with our most popular courses designed for all skill levels
                        </p>
                    </div>
                    <div className="courses-grid">
                        {featuredCourses.map((course) => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                    <div className="section-footer">
                        <Link to="/courses" className="btn btn-primary">
                            View All Courses
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Why Choose SkillForge?</h2>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">◐</div>
                            <h3>AI-Powered Learning</h3>
                            <p>Get instant answers and personalized guidance from our intelligent assistant</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">◉</div>
                            <h3>Personalized Path</h3>
                            <p>Take assessments to get customized course recommendations based on your goals</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">◆</div>
                            <h3>Hands-on Projects</h3>
                            <p>Build real-world projects with step-by-step tutorials and tool recommendations</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">◎</div>
                            <h3>Job Connections</h3>
                            <p>Direct access to relevant job opportunities and internship programs</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">◑</div>
                            <h3>Mock Interviews</h3>
                            <p>Practice with realistic interview scenarios to boost your confidence</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">◇</div>
                            <h3>Free Tools</h3>
                            <p>Download essential tools and resources directly from our platform</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;