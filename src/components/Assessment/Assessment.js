import React, { useState } from 'react';
import './Assessment.css';
import { useUser } from '../../contexts/UserContext';
import { coursesData } from '../../data/coursesData';

const Assessment = () => {
    const { setInterests, setSkillLevel, selectCourse } = useUser();
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isCompleted, setIsCompleted] = useState(false);
    const [recommendations, setRecommendations] = useState([]);

    const assessmentSteps = [
        {
            id: 'interests',
            title: 'What interests you most?',
            subtitle: 'Select all areas that excite you',
            type: 'multiple',
            options: [
                { id: 'marketing', label: 'Digital Marketing & Social Media', icon: '🎯', description: 'Promote brands and engage audiences online' },
                { id: 'design', label: 'Design & Creativity', icon: '🎨', description: 'Create visual content and user experiences' },
                { id: 'writing', label: 'Content Writing & Copywriting', icon: '✍️', description: 'Craft compelling written content' },
                { id: 'business', label: 'Business Analysis & Strategy', icon: '📊', description: 'Analyze processes and drive business growth' },
                { id: 'management', label: 'Project Management', icon: '📋', description: 'Lead teams and deliver successful projects' },
                { id: 'analytics', label: 'Data Analysis & Insights', icon: '📈', description: 'Turn data into actionable insights' }
            ]
        },
        {
            id: 'experience',
            title: 'What\'s your current experience level?',
            subtitle: 'Be honest - this helps us recommend the right starting point',
            type: 'single',
            options: [
                { id: 'beginner', label: 'Complete Beginner', icon: '🌱', description: 'New to these skills, ready to start learning' },
                { id: 'some-knowledge', label: 'Some Knowledge', icon: '📚', description: 'Have basic understanding, want to improve' },
                { id: 'intermediate', label: 'Intermediate', icon: '⚡', description: 'Comfortable with basics, ready for advanced topics' },
                { id: 'advanced', label: 'Advanced', icon: '🚀', description: 'Experienced, looking to master specific areas' }
            ]
        },
        {
            id: 'goals',
            title: 'What are your learning goals?',
            subtitle: 'Select your primary objectives',
            type: 'multiple',
            options: [
                { id: 'career-change', label: 'Career Change', icon: '🔄', description: 'Switch to a new field or role' },
                { id: 'skill-upgrade', label: 'Skill Upgrade', icon: '📈', description: 'Enhance current job performance' },
                { id: 'freelancing', label: 'Freelancing', icon: '💼', description: 'Start freelance or consulting work' },
                { id: 'business', label: 'Start a Business', icon: '🚀', description: 'Launch your own venture' },
                { id: 'personal', label: 'Personal Growth', icon: '🌟', description: 'Learn for personal satisfaction' }
            ]
        },
        {
            id: 'time',
            title: 'How much time can you dedicate?',
            subtitle: 'This helps us suggest the right course duration',
            type: 'single',
            options: [
                { id: 'minimal', label: '1-2 hours per week', icon: '⏰', description: 'Light learning, flexible schedule' },
                { id: 'moderate', label: '3-5 hours per week', icon: '📅', description: 'Steady progress, balanced approach' },
                { id: 'intensive', label: '6-10 hours per week', icon: '🔥', description: 'Fast-track learning, quick results' },
                { id: 'full-time', label: '10+ hours per week', icon: '⚡', description: 'Intensive learning, career focus' }
            ]
        }
    ];

    const handleAnswerSelect = (stepId, optionId, isMultiple = false) => {
        setAnswers(prev => {
            if (isMultiple) {
                const currentAnswers = prev[stepId] || [];
                const isSelected = currentAnswers.includes(optionId);

                return {
                    ...prev,
                    [stepId]: isSelected
                        ? currentAnswers.filter(id => id !== optionId)
                        : [...currentAnswers, optionId]
                };
            } else {
                return {
                    ...prev,
                    [stepId]: optionId
                };
            }
        });
    };

    const canProceed = () => {
        const currentStepData = assessmentSteps[currentStep];
        const answer = answers[currentStepData.id];

        if (currentStepData.type === 'multiple') {
            return answer && answer.length > 0;
        } else {
            return answer !== undefined;
        }
    };

    const nextStep = () => {
        if (currentStep < assessmentSteps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            completeAssessment();
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const completeAssessment = () => {
        // Process answers and generate recommendations
        const userInterests = answers.interests || [];
        const userExperience = answers.experience;
        const userGoals = answers.goals || [];
        const userTime = answers.time;

        // Map experience to skill level
        const skillLevelMap = {
            'beginner': 'beginner',
            'some-knowledge': 'beginner',
            'intermediate': 'intermediate',
            'advanced': 'advanced'
        };

        const skillLevel = skillLevelMap[userExperience] || 'beginner';

        // Generate course recommendations
        const recommendedCourses = coursesData.filter(course => {
            const matchesInterest = userInterests.some(interest =>
                course.category.toLowerCase().includes(interest) ||
                course.skills.some(skill => skill.toLowerCase().includes(interest))
            );
            const matchesLevel = course.level === skillLevel;

            return matchesInterest || matchesLevel;
        }).slice(0, 4);

        // Update user context
        setInterests(userInterests);
        setSkillLevel(skillLevel);

        setRecommendations(recommendedCourses);
        setIsCompleted(true);
    };

    const restartAssessment = () => {
        setCurrentStep(0);
        setAnswers({});
        setIsCompleted(false);
        setRecommendations([]);
    };

    if (isCompleted) {
        return (
            <div className="assessment-page">
                <div className="container">
                    <div className="assessment-results">
                        <div className="results-header">
                            <div className="success-icon">🎉</div>
                            <h1>Assessment Complete!</h1>
                            <p>Based on your responses, here are our personalized recommendations</p>
                        </div>

                        <div className="user-profile-summary">
                            <h3>Your Learning Profile</h3>
                            <div className="profile-tags">
                                <div className="profile-tag">
                                    <span className="tag-label">Interests:</span>
                                    <span className="tag-value">
                                        {(answers.interests || []).join(', ') || 'Not specified'}
                                    </span>
                                </div>
                                <div className="profile-tag">
                                    <span className="tag-label">Experience:</span>
                                    <span className="tag-value">{answers.experience || 'Not specified'}</span>
                                </div>
                                <div className="profile-tag">
                                    <span className="tag-label">Time Commitment:</span>
                                    <span className="tag-value">{answers.time || 'Not specified'}</span>
                                </div>
                            </div>
                        </div>

                        <div className="recommended-courses">
                            <h3>Recommended Courses for You</h3>
                            <div className="recommendations-grid">
                                {recommendations.map(course => (
                                    <div key={course.id} className="recommendation-card">
                                        <div className="course-thumbnail">
                                            <span className="course-icon">{course.thumbnail}</span>
                                        </div>
                                        <div className="course-info">
                                            <h4>{course.title}</h4>
                                            <p>{course.description}</p>
                                            <div className="course-meta">
                                                <span className="course-level">{course.level}</span>
                                                <span className="course-duration">{course.duration}</span>
                                            </div>
                                            <button
                                                className="btn btn-primary"
                                                onClick={() => selectCourse(course)}
                                            >
                                                Start This Course
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="results-actions">
                            <button className="btn btn-secondary" onClick={restartAssessment}>
                                Retake Assessment
                            </button>
                            <button className="btn btn-primary" onClick={() => window.location.href = '/courses'}>
                                Explore All Courses
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const currentStepData = assessmentSteps[currentStep];
    const progress = ((currentStep + 1) / assessmentSteps.length) * 100;

    return (
        <div className="assessment-page">
            <div className="container">
                <div className="assessment-container">
                    <div className="assessment-header">
                        <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                        </div>
                        <div className="step-info">
                            <span className="step-number">Step {currentStep + 1} of {assessmentSteps.length}</span>
                            <span className="step-progress">{Math.round(progress)}% Complete</span>
                        </div>
                    </div>

                    <div className="assessment-content">
                        <div className="question-section">
                            <h2 className="question-title">{currentStepData.title}</h2>
                            <p className="question-subtitle">{currentStepData.subtitle}</p>
                        </div>

                        <div className="options-section">
                            {currentStepData.options.map(option => {
                                const isSelected = currentStepData.type === 'multiple'
                                    ? (answers[currentStepData.id] || []).includes(option.id)
                                    : answers[currentStepData.id] === option.id;

                                return (
                                    <div
                                        key={option.id}
                                        className={`option-card ${isSelected ? 'selected' : ''}`}
                                        onClick={() => handleAnswerSelect(
                                            currentStepData.id,
                                            option.id,
                                            currentStepData.type === 'multiple'
                                        )}
                                    >
                                        <div className="option-icon">{option.icon}</div>
                                        <div className="option-content">
                                            <h4 className="option-label">{option.label}</h4>
                                            <p className="option-description">{option.description}</p>
                                        </div>
                                        <div className="option-check">
                                            {isSelected ? '✓' : ''}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="assessment-actions">
                            <button
                                className="btn btn-secondary"
                                onClick={prevStep}
                                disabled={currentStep === 0}
                            >
                                Previous
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={nextStep}
                                disabled={!canProceed()}
                            >
                                {currentStep === assessmentSteps.length - 1 ? 'Complete Assessment' : 'Next'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Assessment;