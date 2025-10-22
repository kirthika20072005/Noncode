import React, { useState, useEffect } from 'react';
import './Projects.css';
import { useUser } from '../../contexts/UserContext';
import { coursesData } from '../../data/coursesData';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedDifficulty, setSelectedDifficulty] = useState('all');
    const { selectedCourse, interests } = useUser();

    const projectsData = [
        {
            id: 1,
            title: 'Social Media Marketing Campaign',
            description: 'Create a complete social media marketing campaign for a fictional brand including content calendar, posts, and analytics tracking.',
            category: 'Marketing',
            difficulty: 'beginner',
            duration: '2-3 weeks',
            skills: ['Social Media', 'Content Creation', 'Analytics', 'Strategy'],
            tools: ['Canva', 'Hootsuite', 'Google Analytics', 'Facebook Ads Manager'],
            thumbnail: '◆',
            videoTutorial: {
                title: 'Social Media Campaign Tutorial',
                duration: '45:30',
                youtubeId: 'dQw4w9WgXcQ'
            },
            deliverables: [
                'Brand analysis and target audience research',
                '30-day content calendar',
                '20 social media posts with graphics',
                'Campaign performance report'
            ]
        },
        {
            id: 2,
            title: 'Mobile App UI/UX Redesign',
            description: 'Redesign an existing mobile app interface focusing on user experience improvements and modern design principles.',
            category: 'Design',
            difficulty: 'intermediate',
            duration: '3-4 weeks',
            skills: ['UI Design', 'UX Research', 'Prototyping', 'User Testing'],
            tools: ['Figma', 'Adobe XD', 'InVision', 'Maze'],
            thumbnail: '◈',
            videoTutorial: {
                title: 'Mobile App Redesign Process',
                duration: '52:15',
                youtubeId: 'dQw4w9WgXcQ'
            },
            deliverables: [
                'User research and persona development',
                'Wireframes and user flow diagrams',
                'High-fidelity mockups',
                'Interactive prototype'
            ]
        },
        {
            id: 3,
            title: 'Content Marketing Blog Strategy',
            description: 'Develop a comprehensive blog content strategy including SEO optimization, content calendar, and performance tracking.',
            category: 'Writing',
            difficulty: 'beginner',
            duration: '2-3 weeks',
            skills: ['Content Strategy', 'SEO Writing', 'Keyword Research', 'Analytics'],
            tools: ['WordPress', 'SEMrush', 'Google Analytics', 'Grammarly'],
            thumbnail: '◇',
            videoTutorial: {
                title: 'Blog Strategy Development',
                duration: '38:45',
                youtubeId: 'dQw4w9WgXcQ'
            },
            deliverables: [
                'Content audit and competitor analysis',
                'Keyword research report',
                '3-month content calendar',
                '5 optimized blog posts'
            ]
        },
        {
            id: 4,
            title: 'Business Process Optimization',
            description: 'Analyze and optimize a business process using process mapping, stakeholder interviews, and improvement recommendations.',
            category: 'Business',
            difficulty: 'advanced',
            duration: '4-5 weeks',
            skills: ['Process Analysis', 'Stakeholder Management', 'Data Analysis', 'Project Management'],
            tools: ['Visio', 'Lucidchart', 'Excel', 'PowerBI'],
            thumbnail: '◎',
            videoTutorial: {
                title: 'Business Process Analysis',
                duration: '65:20',
                youtubeId: 'dQw4w9WgXcQ'
            },
            deliverables: [
                'Current state process map',
                'Stakeholder interview summary',
                'Gap analysis report',
                'Future state recommendations'
            ]
        },
        {
            id: 5,
            title: 'Brand Identity Design Package',
            description: 'Create a complete brand identity including logo, color palette, typography, and brand guidelines for a startup.',
            category: 'Design',
            difficulty: 'intermediate',
            duration: '3-4 weeks',
            skills: ['Logo Design', 'Brand Strategy', 'Typography', 'Color Theory'],
            tools: ['Adobe Illustrator', 'Photoshop', 'Canva', 'Figma'],
            thumbnail: '◈',
            videoTutorial: {
                title: 'Brand Identity Creation',
                duration: '48:30',
                youtubeId: 'dQw4w9WgXcQ'
            },
            deliverables: [
                'Brand strategy document',
                'Logo variations and usage guidelines',
                'Color palette and typography guide',
                'Brand application mockups'
            ]
        },
        {
            id: 6,
            title: 'Data Dashboard Creation',
            description: 'Build an interactive data dashboard to visualize business metrics and KPIs using Excel and PowerBI.',
            category: 'Analytics',
            difficulty: 'intermediate',
            duration: '2-3 weeks',
            skills: ['Data Visualization', 'Excel', 'Dashboard Design', 'KPI Analysis'],
            tools: ['Microsoft Excel', 'Power BI', 'Tableau', 'Google Data Studio'],
            thumbnail: '◒',
            videoTutorial: {
                title: 'Dashboard Design Tutorial',
                duration: '42:10',
                youtubeId: 'dQw4w9WgXcQ'
            },
            deliverables: [
                'Data requirements document',
                'Interactive Excel dashboard',
                'PowerBI visualization',
                'Dashboard user guide'
            ]
        }
    ];

    useEffect(() => {
        setProjects(projectsData);
    }, []);

    const getRecommendedProjects = () => {
        if (!selectedCourse && (!interests || interests.length === 0)) {
            return projects.slice(0, 3);
        }

        return projects.filter(project => {
            const courseMatch = selectedCourse &&
                project.skills.some(skill =>
                    selectedCourse.skills.some(courseSkill =>
                        courseSkill.toLowerCase().includes(skill.toLowerCase())
                    )
                );

            const interestMatch = interests && interests.some(interest =>
                project.category.toLowerCase().includes(interest.toLowerCase()) ||
                project.skills.some(skill => skill.toLowerCase().includes(interest.toLowerCase()))
            );

            return courseMatch || interestMatch;
        }).slice(0, 3);
    };

    const filteredProjects = projects.filter(project => {
        if (selectedCategory !== 'all' && project.category.toLowerCase() !== selectedCategory.toLowerCase()) {
            return false;
        }
        if (selectedDifficulty !== 'all' && project.difficulty !== selectedDifficulty) {
            return false;
        }
        return true;
    });

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'beginner': return '#2ecc71';
            case 'intermediate': return '#f39c12';
            case 'advanced': return '#e74c3c';
            default: return '#667eea';
        }
    };

    const recommendedProjects = getRecommendedProjects();

    return (
        <div className="projects-page">
            <div className="container">
                <div className="projects-header">
                    <h1 className="page-title">Hands-on Projects</h1>
                    <p className="page-description">
                        Build real-world projects to showcase your skills and gain practical experience
                    </p>
                </div>

                {/* Recommended Projects */}
                {recommendedProjects.length > 0 && (
                    <section className="recommended-projects">
                        <h2 className="section-title">
                            <span className="title-icon">◉</span>
                            Recommended for You
                        </h2>
                        <div className="recommended-grid">
                            {recommendedProjects.map(project => (
                                <div key={project.id} className="project-card recommended">
                                    <div className="project-thumbnail">
                                        <span className="project-icon">{project.thumbnail}</span>
                                        <div className="project-difficulty" style={{ backgroundColor: getDifficultyColor(project.difficulty) }}>
                                            {project.difficulty}
                                        </div>
                                    </div>
                                    <div className="project-content">
                                        <div className="project-category">{project.category}</div>
                                        <h3 className="project-title">{project.title}</h3>
                                        <p className="project-description">{project.description}</p>
                                        <div className="project-meta">
                                            <span className="project-duration">⏱️ {project.duration}</span>
                                            <span className="project-deliverables">📋 {project.deliverables.length} deliverables</span>
                                        </div>
                                        <button className="btn btn-primary project-btn">
                                            Start Project
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Filters */}
                <div className="projects-filters">
                    <div className="filter-group">
                        <label>Category</label>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="all">All Categories</option>
                            <option value="marketing">Marketing</option>
                            <option value="design">Design</option>
                            <option value="writing">Writing</option>
                            <option value="business">Business</option>
                            <option value="analytics">Analytics</option>
                        </select>
                    </div>
                    <div className="filter-group">
                        <label>Difficulty</label>
                        <select
                            value={selectedDifficulty}
                            onChange={(e) => setSelectedDifficulty(e.target.value)}
                        >
                            <option value="all">All Levels</option>
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                    </div>
                </div>

                {/* All Projects */}
                <section className="all-projects">
                    <h2 className="section-title">All Projects ({filteredProjects.length})</h2>
                    <div className="projects-grid">
                        {filteredProjects.map(project => (
                            <div key={project.id} className="project-card">
                                <div className="project-thumbnail">
                                    <span className="project-icon">{project.thumbnail}</span>
                                    <div className="project-difficulty" style={{ backgroundColor: getDifficultyColor(project.difficulty) }}>
                                        {project.difficulty}
                                    </div>
                                </div>

                                <div className="project-content">
                                    <div className="project-category">{project.category}</div>
                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-description">{project.description}</p>

                                    <div className="project-skills">
                                        {project.skills.slice(0, 3).map((skill, index) => (
                                            <span key={index} className="skill-tag">{skill}</span>
                                        ))}
                                        {project.skills.length > 3 && (
                                            <span className="skill-tag more">+{project.skills.length - 3}</span>
                                        )}
                                    </div>

                                    <div className="project-tools">
                                        <span className="tools-label">Tools:</span>
                                        <div className="tools-list">
                                            {project.tools.slice(0, 2).map((tool, index) => (
                                                <span key={index} className="tool-tag">{tool}</span>
                                            ))}
                                            {project.tools.length > 2 && (
                                                <span className="tool-tag more">+{project.tools.length - 2}</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="project-meta">
                                        <span className="project-duration">⏱️ {project.duration}</span>
                                        <span className="project-video">🎥 Tutorial included</span>
                                    </div>

                                    <div className="project-actions">
                                        <button className="btn btn-primary project-btn">
                                            Start Project
                                        </button>
                                        <button className="btn btn-secondary preview-btn">
                                            Preview
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Projects;