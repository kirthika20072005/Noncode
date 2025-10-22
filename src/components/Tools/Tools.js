import React, { useState, useEffect } from 'react';
import './Tools.css';
import { useUser } from '../../contexts/UserContext';

const Tools = () => {
    const [tools, setTools] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const { selectedCourse, interests } = useUser();

    const toolsData = [
        {
            id: 1,
            name: 'Canva Pro',
            description: 'Professional design tool for creating graphics, presentations, and marketing materials',
            category: 'Design',
            size: '156 MB',
            version: '1.67.0',
            platform: ['Windows', 'Mac', 'Web'],
            price: 'Free',
            rating: 4.8,
            downloads: 15420,
            icon: '◈',
            features: ['Drag & Drop Editor', '100K+ Templates', 'Brand Kit', 'Team Collaboration'],
            downloadUrl: 'https://canva.com/download',
            requirements: 'Windows 10+, 4GB RAM',
            relatedCourses: ['Digital Marketing', 'Graphic Design', 'Social Media Management']
        },
        {
            id: 2,
            name: 'Figma',
            description: 'Collaborative interface design tool for UI/UX designers and teams',
            category: 'Design',
            size: '89 MB',
            version: '116.5.4',
            platform: ['Windows', 'Mac', 'Web'],
            price: 'Free',
            rating: 4.9,
            downloads: 8930,
            icon: '◇',
            features: ['Real-time Collaboration', 'Prototyping', 'Design Systems', 'Developer Handoff'],
            downloadUrl: 'https://figma.com/downloads',
            requirements: 'Windows 10+, 8GB RAM recommended',
            relatedCourses: ['UI/UX Design', 'Prototyping', 'Design Systems']
        },
        {
            id: 3,
            name: 'Grammarly',
            description: 'AI-powered writing assistant for grammar, spelling, and style improvements',
            category: 'Writing',
            size: '45 MB',
            version: '1.5.77',
            platform: ['Windows', 'Mac', 'Browser Extension'],
            price: 'Freemium',
            rating: 4.7,
            downloads: 23450,
            icon: '◇',
            features: ['Grammar Check', 'Plagiarism Detection', 'Tone Suggestions', 'Writing Goals'],
            downloadUrl: 'https://grammarly.com/native/windows',
            requirements: 'Windows 8+, 2GB RAM',
            relatedCourses: ['Content Writing', 'Copywriting', 'Blog Writing']
        },
        {
            id: 4,
            name: 'Hootsuite',
            description: 'Social media management platform for scheduling and analytics',
            category: 'Marketing',
            size: '78 MB',
            version: '4.2.1',
            platform: ['Windows', 'Mac', 'Web', 'Mobile'],
            price: 'Freemium',
            rating: 4.6,
            downloads: 12340,
            icon: '◆',
            features: ['Post Scheduling', 'Analytics Dashboard', 'Team Management', 'Content Calendar'],
            downloadUrl: 'https://hootsuite.com/plans',
            requirements: 'Windows 10+, 4GB RAM',
            relatedCourses: ['Social Media Marketing', 'Digital Marketing', 'Content Strategy']
        },
        {
            id: 5,
            name: 'Microsoft Excel',
            description: 'Powerful spreadsheet application for data analysis and visualization',
            category: 'Analytics',
            size: '3.2 GB',
            version: '2021',
            platform: ['Windows', 'Mac'],
            price: 'Paid',
            rating: 4.5,
            downloads: 45670,
            icon: '◒',
            features: ['Advanced Formulas', 'Pivot Tables', 'Charts & Graphs', 'Data Analysis Tools'],
            downloadUrl: 'https://office.microsoft.com/excel',
            requirements: 'Windows 10+, 4GB RAM, 4GB storage',
            relatedCourses: ['Data Analysis', 'Business Analysis', 'Financial Modeling']
        },
        {
            id: 6,
            name: 'Trello',
            description: 'Visual project management tool using boards, lists, and cards',
            category: 'Management',
            size: '67 MB',
            version: '2.1.8',
            platform: ['Windows', 'Mac', 'Web', 'Mobile'],
            price: 'Freemium',
            rating: 4.4,
            downloads: 18920,
            icon: '◐',
            features: ['Kanban Boards', 'Team Collaboration', 'Due Dates', 'File Attachments'],
            downloadUrl: 'https://trello.com/platforms',
            requirements: 'Windows 8+, 2GB RAM',
            relatedCourses: ['Project Management', 'Team Leadership', 'Agile Methodology']
        },
        {
            id: 7,
            name: 'Adobe Photoshop',
            description: 'Industry-standard image editing and graphic design software',
            category: 'Design',
            size: '2.8 GB',
            version: '2024',
            platform: ['Windows', 'Mac'],
            price: 'Subscription',
            rating: 4.8,
            downloads: 34560,
            icon: '◈',
            features: ['Photo Editing', 'Digital Painting', 'Layer Management', 'AI-Powered Tools'],
            downloadUrl: 'https://adobe.com/products/photoshop',
            requirements: 'Windows 10+, 8GB RAM, 4GB storage',
            relatedCourses: ['Graphic Design', 'Photo Editing', 'Digital Art']
        },
        {
            id: 8,
            name: 'Google Analytics',
            description: 'Web analytics service for tracking and reporting website traffic',
            category: 'Analytics',
            size: 'Web-based',
            version: 'GA4',
            platform: ['Web'],
            price: 'Free',
            rating: 4.6,
            downloads: 28740,
            icon: '◒',
            features: ['Traffic Analysis', 'Conversion Tracking', 'Custom Reports', 'Real-time Data'],
            downloadUrl: 'https://analytics.google.com',
            requirements: 'Web browser, Google account',
            relatedCourses: ['Digital Marketing', 'Web Analytics', 'SEO']
        }
    ];

    useEffect(() => {
        setTools(toolsData);
    }, []);

    const getRecommendedTools = () => {
        if (!selectedCourse && (!interests || interests.length === 0)) {
            return tools.slice(0, 4);
        }

        return tools.filter(tool => {
            const courseMatch = selectedCourse &&
                tool.relatedCourses.some(course =>
                    course.toLowerCase().includes(selectedCourse.title.toLowerCase()) ||
                    selectedCourse.title.toLowerCase().includes(course.toLowerCase())
                );

            const interestMatch = interests && interests.some(interest =>
                tool.category.toLowerCase().includes(interest.toLowerCase()) ||
                tool.relatedCourses.some(course => course.toLowerCase().includes(interest.toLowerCase()))
            );

            return courseMatch || interestMatch;
        }).slice(0, 4);
    };

    const filteredTools = tools.filter(tool => {
        const categoryMatch = selectedCategory === 'all' || tool.category.toLowerCase() === selectedCategory.toLowerCase();
        const searchMatch = searchTerm === '' ||
            tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tool.features.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase()));

        return categoryMatch && searchMatch;
    });

    const handleDownload = (tool) => {
        // In a real app, this would handle the actual download
        window.open(tool.downloadUrl, '_blank');
    };

    const recommendedTools = getRecommendedTools();

    return (
        <div className="tools-page">
            <div className="container">
                <div className="tools-header">
                    <h1 className="page-title">Tools & Resources</h1>
                    <p className="page-description">
                        Download essential tools and software to enhance your learning experience
                    </p>
                </div>

                {/* Recommended Tools */}
                {recommendedTools.length > 0 && (
                    <section className="recommended-tools">
                        <h2 className="section-title">
                            <span className="title-icon">◉</span>
                            Recommended for Your Course
                        </h2>
                        <div className="recommended-grid">
                            {recommendedTools.map(tool => (
                                <div key={tool.id} className="tool-card recommended">
                                    <div className="tool-header">
                                        <div className="tool-icon">{tool.icon}</div>
                                        <div className="tool-price">{tool.price}</div>
                                    </div>
                                    <div className="tool-info">
                                        <h3 className="tool-name">{tool.name}</h3>
                                        <p className="tool-description">{tool.description}</p>
                                        <div className="tool-meta">
                                            <span className="tool-rating">⭐ {tool.rating}</span>
                                            <span className="tool-downloads">📥 {tool.downloads.toLocaleString()}</span>
                                        </div>
                                        <button
                                            className="btn btn-primary download-btn"
                                            onClick={() => handleDownload(tool)}
                                        >
                                            Download
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Search and Filters */}
                <div className="tools-controls">
                    <div className="search-section">
                        <div className="search-box">
                            <span className="search-icon">◎</span>
                            <input
                                type="text"
                                placeholder="Search tools, features, or categories..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </div>
                    </div>

                    <div className="filter-section">
                        <label>Category</label>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="all">All Categories</option>
                            <option value="design">Design</option>
                            <option value="writing">Writing</option>
                            <option value="marketing">Marketing</option>
                            <option value="analytics">Analytics</option>
                            <option value="management">Management</option>
                        </select>
                    </div>
                </div>

                {/* All Tools */}
                <section className="all-tools">
                    <h2 className="section-title">
                        All Tools ({filteredTools.length})
                    </h2>
                    <div className="tools-grid">
                        {filteredTools.map(tool => (
                            <div key={tool.id} className="tool-card">
                                <div className="tool-header">
                                    <div className="tool-icon">{tool.icon}</div>
                                    <div className="tool-category">{tool.category}</div>
                                </div>

                                <div className="tool-info">
                                    <h3 className="tool-name">{tool.name}</h3>
                                    <p className="tool-description">{tool.description}</p>

                                    <div className="tool-details">
                                        <div className="detail-item">
                                            <span className="detail-label">Size:</span>
                                            <span className="detail-value">{tool.size}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Version:</span>
                                            <span className="detail-value">{tool.version}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Platform:</span>
                                            <span className="detail-value">{tool.platform.join(', ')}</span>
                                        </div>
                                    </div>

                                    <div className="tool-features">
                                        <span className="features-label">Key Features:</span>
                                        <div className="features-list">
                                            {tool.features.slice(0, 3).map((feature, index) => (
                                                <span key={index} className="feature-tag">{feature}</span>
                                            ))}
                                            {tool.features.length > 3 && (
                                                <span className="feature-tag more">+{tool.features.length - 3}</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="tool-meta">
                                        <div className="meta-left">
                                            <span className="tool-rating">⭐ {tool.rating}</span>
                                            <span className="tool-downloads">📥 {tool.downloads.toLocaleString()}</span>
                                        </div>
                                        <div className="tool-price-badge">{tool.price}</div>
                                    </div>

                                    <div className="tool-actions">
                                        <button
                                            className="btn btn-primary download-btn"
                                            onClick={() => handleDownload(tool)}
                                        >
                                            Download
                                        </button>
                                        <button className="btn btn-secondary info-btn">
                                            More Info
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

export default Tools;