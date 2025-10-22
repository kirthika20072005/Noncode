import React, { useState, useEffect } from 'react';
import './MockInterview.css';
import { useUser } from '../../contexts/UserContext';

const MockInterview = () => {
    const [selectedRole, setSelectedRole] = useState('');
    const [interviewType, setInterviewType] = useState('behavioral');
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [isInterviewActive, setIsInterviewActive] = useState(false);
    const [userAnswers, setUserAnswers] = useState([]);
    const [currentAnswer, setCurrentAnswer] = useState('');
    const [timeRemaining, setTimeRemaining] = useState(120); // 2 minutes per question
    const [isRecording, setIsRecording] = useState(false);
    const [interviewComplete, setInterviewComplete] = useState(false);
    const [feedback, setFeedback] = useState(null);
    const { selectedCourse, interests } = useUser();

    const interviewRoles = [
        { id: 'digital-marketing', name: 'Digital Marketing Specialist', icon: '◆' },
        { id: 'ui-ux-designer', name: 'UI/UX Designer', icon: '◈' },
        { id: 'content-writer', name: 'Content Writer', icon: '◇' },
        { id: 'business-analyst', name: 'Business Analyst', icon: '◎' },
        { id: 'project-manager', name: 'Project Manager', icon: '◐' },
        { id: 'social-media-manager', name: 'Social Media Manager', icon: '◑' }
    ];

    const interviewQuestions = {
        'digital-marketing': {
            behavioral: [
                'Tell me about a successful marketing campaign you\'ve worked on.',
                'How do you stay updated with the latest digital marketing trends?',
                'Describe a time when a campaign didn\'t perform as expected. What did you do?',
                'How do you measure the success of a digital marketing campaign?',
                'Tell me about a time you had to work with a tight budget for a campaign.'
            ],
            technical: [
                'Explain the difference between SEO and SEM.',
                'How would you optimize a website\'s conversion rate?',
                'What metrics would you track for a social media campaign?',
                'How do you approach A/B testing for email campaigns?',
                'Explain the customer journey and how you would map it.'
            ]
        },
        'ui-ux-designer': {
            behavioral: [
                'Tell me about a design project you\'re most proud of.',
                'How do you handle feedback and criticism of your designs?',
                'Describe a time when you had to advocate for the user experience.',
                'How do you approach working with developers and stakeholders?',
                'Tell me about a time you had to design under tight deadlines.'
            ],
            technical: [
                'Walk me through your design process from concept to final product.',
                'How do you conduct user research and usability testing?',
                'Explain the principles of good user interface design.',
                'How do you ensure accessibility in your designs?',
                'What\'s your approach to creating a design system?'
            ]
        },
        'content-writer': {
            behavioral: [
                'Tell me about a piece of content that performed exceptionally well.',
                'How do you handle writer\'s block or creative challenges?',
                'Describe a time when you had to write about a topic you weren\'t familiar with.',
                'How do you manage multiple writing projects with different deadlines?',
                'Tell me about a time you received difficult feedback on your writing.'
            ],
            technical: [
                'How do you approach SEO when writing content?',
                'Explain your process for researching and fact-checking content.',
                'How do you adapt your writing style for different audiences?',
                'What tools do you use for content planning and optimization?',
                'How do you measure the success of your content?'
            ]
        }
    };

    useEffect(() => {
        let timer;
        if (isInterviewActive && timeRemaining > 0) {
            timer = setTimeout(() => setTimeRemaining(timeRemaining - 1), 1000);
        } else if (timeRemaining === 0) {
            handleNextQuestion();
        }
        return () => clearTimeout(timer);
    }, [isInterviewActive, timeRemaining]);

    const startInterview = () => {
        if (!selectedRole) {
            alert('Please select a role first');
            return;
        }
        setIsInterviewActive(true);
        setCurrentQuestion(0);
        setUserAnswers([]);
        setTimeRemaining(120);
        setInterviewComplete(false);
    };

    const handleNextQuestion = () => {
        const questions = interviewQuestions[selectedRole]?.[interviewType] || [];

        if (currentAnswer.trim()) {
            setUserAnswers([...userAnswers, {
                question: questions[currentQuestion],
                answer: currentAnswer,
                timeUsed: 120 - timeRemaining
            }]);
        }

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setCurrentAnswer('');
            setTimeRemaining(120);
        } else {
            completeInterview();
        }
    };

    const completeInterview = () => {
        setIsInterviewActive(false);
        setInterviewComplete(true);
        generateFeedback();
    };

    const generateFeedback = () => {
        const totalQuestions = userAnswers.length;
        const avgTimeUsed = userAnswers.reduce((acc, answer) => acc + answer.timeUsed, 0) / totalQuestions;
        const completionRate = (totalQuestions / (interviewQuestions[selectedRole]?.[interviewType]?.length || 5)) * 100;

        setFeedback({
            score: Math.round(75 + Math.random() * 20), // Mock score between 75-95
            completionRate: Math.round(completionRate),
            avgTimeUsed: Math.round(avgTimeUsed),
            strengths: [
                'Clear communication',
                'Good examples provided',
                'Structured responses'
            ],
            improvements: [
                'Provide more specific metrics',
                'Include more recent examples',
                'Practice concise answers'
            ],
            recommendations: [
                'Research common industry challenges',
                'Prepare STAR method examples',
                'Practice with a timer'
            ]
        });
    };

    const resetInterview = () => {
        setIsInterviewActive(false);
        setInterviewComplete(false);
        setCurrentQuestion(0);
        setUserAnswers([]);
        setCurrentAnswer('');
        setTimeRemaining(120);
        setFeedback(null);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const getRecommendedRole = () => {
        if (selectedCourse) {
            const courseTitle = selectedCourse.title.toLowerCase();
            if (courseTitle.includes('marketing')) return 'digital-marketing';
            if (courseTitle.includes('design') || courseTitle.includes('ui')) return 'ui-ux-designer';
            if (courseTitle.includes('writing') || courseTitle.includes('content')) return 'content-writer';
            if (courseTitle.includes('business')) return 'business-analyst';
            if (courseTitle.includes('project')) return 'project-manager';
        }
        return '';
    };

    const questions = interviewQuestions[selectedRole]?.[interviewType] || [];

    if (interviewComplete && feedback) {
        return (
            <div className="mock-interview-page">
                <div className="container">
                    <div className="interview-results">
                        <div className="results-header">
                            <div className="success-icon">◉</div>
                            <h1>Interview Complete!</h1>
                            <p>Here's your performance summary and feedback</p>
                        </div>

                        <div className="score-summary">
                            <div className="score-card">
                                <div className="score-number">{feedback.score}</div>
                                <div className="score-label">Overall Score</div>
                            </div>
                            <div className="score-metrics">
                                <div className="metric">
                                    <span className="metric-value">{feedback.completionRate}%</span>
                                    <span className="metric-label">Completion Rate</span>
                                </div>
                                <div className="metric">
                                    <span className="metric-value">{formatTime(feedback.avgTimeUsed)}</span>
                                    <span className="metric-label">Avg. Response Time</span>
                                </div>
                                <div className="metric">
                                    <span className="metric-value">{userAnswers.length}</span>
                                    <span className="metric-label">Questions Answered</span>
                                </div>
                            </div>
                        </div>

                        <div className="feedback-sections">
                            <div className="feedback-section">
                                <h3>💪 Strengths</h3>
                                <ul>
                                    {feedback.strengths.map((strength, index) => (
                                        <li key={index}>{strength}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="feedback-section">
                                <h3>◉ Areas for Improvement</h3>
                                <ul>
                                    {feedback.improvements.map((improvement, index) => (
                                        <li key={index}>{improvement}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="feedback-section">
                                <h3>📚 Recommendations</h3>
                                <ul>
                                    {feedback.recommendations.map((recommendation, index) => (
                                        <li key={index}>{recommendation}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="results-actions">
                            <button className="btn btn-primary" onClick={resetInterview}>
                                Take Another Interview
                            </button>
                            <button className="btn btn-secondary" onClick={() => window.print()}>
                                Save Results
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (isInterviewActive) {
        return (
            <div className="mock-interview-page">
                <div className="container">
                    <div className="interview-active">
                        <div className="interview-header">
                            <div className="interview-info">
                                <h2>{interviewRoles.find(role => role.id === selectedRole)?.name} Interview</h2>
                                <span className="interview-type">{interviewType} Questions</span>
                            </div>
                            <div className="interview-progress">
                                <div className="question-counter">
                                    Question {currentQuestion + 1} of {questions.length}
                                </div>
                                <div className="timer">
                                    <span className="timer-icon">◐</span>
                                    <span className={`timer-value ${timeRemaining < 30 ? 'warning' : ''}`}>
                                        {formatTime(timeRemaining)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                            ></div>
                        </div>

                        <div className="question-section">
                            <div className="question-card">
                                <h3 className="question-text">{questions[currentQuestion]}</h3>
                                <div className="answer-section">
                                    <textarea
                                        value={currentAnswer}
                                        onChange={(e) => setCurrentAnswer(e.target.value)}
                                        placeholder="Type your answer here... Use the STAR method (Situation, Task, Action, Result) for behavioral questions."
                                        className="answer-input"
                                        rows="8"
                                    />
                                    <div className="answer-actions">
                                        <button
                                            className="btn btn-secondary"
                                            onClick={() => setIsRecording(!isRecording)}
                                        >
                                            {isRecording ? '⏹️ Stop Recording' : '🎤 Voice Answer'}
                                        </button>
                                        <button
                                            className="btn btn-primary"
                                            onClick={handleNextQuestion}
                                            disabled={!currentAnswer.trim()}
                                        >
                                            {currentQuestion < questions.length - 1 ? 'Next Question' : 'Complete Interview'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="mock-interview-page">
            <div className="container">
                <div className="interview-setup">
                    <div className="setup-header">
                        <h1 className="page-title">Mock Interview Practice</h1>
                        <p className="page-description">
                            Practice your interview skills with realistic questions tailored to your target role
                        </p>
                    </div>

                    {getRecommendedRole() && (
                        <div className="recommended-role">
                            <h3>◉ Recommended for your course:</h3>
                            <button
                                className="role-suggestion"
                                onClick={() => setSelectedRole(getRecommendedRole())}
                            >
                                {interviewRoles.find(role => role.id === getRecommendedRole())?.name}
                            </button>
                        </div>
                    )}

                    <div className="setup-section">
                        <h3>Select Interview Role</h3>
                        <div className="roles-grid">
                            {interviewRoles.map(role => (
                                <div
                                    key={role.id}
                                    className={`role-card ${selectedRole === role.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedRole(role.id)}
                                >
                                    <div className="role-icon">{role.icon}</div>
                                    <div className="role-name">{role.name}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="setup-section">
                        <h3>Interview Type</h3>
                        <div className="interview-types">
                            <button
                                className={`type-btn ${interviewType === 'behavioral' ? 'active' : ''}`}
                                onClick={() => setInterviewType('behavioral')}
                            >
                                <span className="type-icon">💭</span>
                                <div className="type-info">
                                    <div className="type-name">Behavioral</div>
                                    <div className="type-description">Experience-based questions</div>
                                </div>
                            </button>
                            <button
                                className={`type-btn ${interviewType === 'technical' ? 'active' : ''}`}
                                onClick={() => setInterviewType('technical')}
                            >
                                <span className="type-icon">🔧</span>
                                <div className="type-info">
                                    <div className="type-name">Technical</div>
                                    <div className="type-description">Skill and knowledge-based</div>
                                </div>
                            </button>
                        </div>
                    </div>

                    <div className="interview-info">
                        <h3>What to Expect</h3>
                        <div className="info-grid">
                            <div className="info-item">
                                <span className="info-icon">◈</span>
                                <div className="info-content">
                                    <h4>5 Questions</h4>
                                    <p>Carefully selected questions for your chosen role</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">◐</span>
                                <div className="info-content">
                                    <h4>2 Minutes Each</h4>
                                    <p>Standard interview response time</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">◒</span>
                                <div className="info-content">
                                    <h4>Instant Feedback</h4>
                                    <p>Get detailed performance analysis</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">◉</span>
                                <div className="info-content">
                                    <h4>Improvement Tips</h4>
                                    <p>Personalized recommendations</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="setup-actions">
                        <button
                            className="btn btn-primary start-btn"
                            onClick={startInterview}
                            disabled={!selectedRole}
                        >
                            Start Mock Interview
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MockInterview;