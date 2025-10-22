import React, { useState, useRef, useEffect } from 'react';
import './AIAssistant.css';
import { useUser } from '../../contexts/UserContext';

const AIAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'ai',
            content: 'Hi! I\'m your AI learning assistant. I can help you with course content, answer questions, and guide your learning journey. What would you like to know?',
            timestamp: new Date()
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const { selectedCourse, interests } = useUser();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const quickQuestions = [
        'What should I learn first?',
        'Explain this concept',
        'Recommend practice exercises',
        'Career advice',
        'Study tips'
    ];

    const generateAIResponse = (userMessage) => {
        // Simulate AI responses based on context
        const responses = {
            greeting: [
                'Hello! I\'m here to help you with your learning journey. What can I assist you with today?',
                'Hi there! Ready to learn something new? I\'m here to guide you through any questions you have.'
            ],
            course: [
                `Great choice on ${selectedCourse?.title || 'your selected course'}! This course will help you develop valuable skills. What specific topic would you like to explore?`,
                'I can help you understand the course material better. Which lesson or concept would you like me to explain?'
            ],
            career: [
                'Career development is exciting! Based on your interests in ' + (interests?.join(', ') || 'your chosen field') + ', I recommend focusing on practical projects and building a strong portfolio.',
                'The job market is great for non-coding skills! I suggest completing projects, getting certifications, and networking in your field.'
            ],
            study: [
                'Here are some effective study tips: 1) Set specific learning goals, 2) Practice regularly with hands-on projects, 3) Join online communities, 4) Take breaks to avoid burnout.',
                'For better retention, try the Feynman technique - explain concepts in simple terms as if teaching someone else.'
            ],
            default: [
                'That\'s an interesting question! Let me help you with that. Could you provide more specific details about what you\'d like to learn?',
                'I\'m here to help! Can you tell me more about what you\'re trying to understand or accomplish?'
            ]
        };

        const message = userMessage.toLowerCase();
        let responseType = 'default';

        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            responseType = 'greeting';
        } else if (message.includes('course') || message.includes('learn') || message.includes('study')) {
            responseType = 'course';
        } else if (message.includes('career') || message.includes('job') || message.includes('work')) {
            responseType = 'career';
        } else if (message.includes('tip') || message.includes('how to') || message.includes('study')) {
            responseType = 'study';
        }

        const responseArray = responses[responseType];
        return responseArray[Math.floor(Math.random() * responseArray.length)];
    };

    const handleSendMessage = async () => {
        if (!inputMessage.trim()) return;

        const userMessage = {
            id: Date.now(),
            type: 'user',
            content: inputMessage,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');
        setIsTyping(true);

        // Simulate AI processing time
        setTimeout(() => {
            const aiResponse = {
                id: Date.now() + 1,
                type: 'ai',
                content: generateAIResponse(inputMessage),
                timestamp: new Date()
            };

            setMessages(prev => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const handleQuickQuestion = (question) => {
        setInputMessage(question);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const formatTime = (timestamp) => {
        return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <>
            {/* AI Assistant Toggle Button */}
            <button
                className={`ai-toggle-btn ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="ai-icon">◐</span>
                {!isOpen && <span className="notification-dot"></span>}
            </button>

            {/* AI Assistant Panel */}
            <div className={`ai-assistant-panel ${isOpen ? 'open' : ''}`}>
                <div className="ai-header">
                    <div className="ai-info">
                        <div className="ai-avatar">◐</div>
                        <div className="ai-details">
                            <h3>AI Learning Assistant</h3>
                            <span className="ai-status">Online • Ready to help</span>
                        </div>
                    </div>
                    <button
                        className="close-btn"
                        onClick={() => setIsOpen(false)}
                    >
                        ✕
                    </button>
                </div>

                <div className="ai-messages">
                    {messages.map((message) => (
                        <div key={message.id} className={`message ${message.type}`}>
                            <div className="message-content">
                                <p>{message.content}</p>
                                <span className="message-time">{formatTime(message.timestamp)}</span>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="message ai typing">
                            <div className="message-content">
                                <div className="typing-indicator">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Quick Questions */}
                <div className="quick-questions">
                    <p className="quick-title">Quick questions:</p>
                    <div className="quick-buttons">
                        {quickQuestions.map((question, index) => (
                            <button
                                key={index}
                                className="quick-btn"
                                onClick={() => handleQuickQuestion(question)}
                            >
                                {question}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="ai-input">
                    <div className="input-container">
                        <textarea
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask me anything about your course..."
                            className="message-input"
                            rows="1"
                        />
                        <button
                            className="send-btn"
                            onClick={handleSendMessage}
                            disabled={!inputMessage.trim() || isTyping}
                        >
                            <span className="send-icon">📤</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Overlay */}
            {isOpen && <div className="ai-overlay" onClick={() => setIsOpen(false)}></div>}
        </>
    );
};

export default AIAssistant;