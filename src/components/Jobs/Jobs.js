import React, { useState, useEffect } from 'react';
import './Jobs.css';
import { useUser } from '../../contexts/UserContext';

const Jobs = () => {
    const [activeTab, setActiveTab] = useState('jobs');
    const [jobs, setJobs] = useState([]);
    const [internships, setInternships] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        location: 'all',
        experience: 'all',
        type: 'all'
    });
    const { selectedCourse, interests } = useUser();

    // Mock job data - in real app, this would come from APIs
    const mockJobs = [
        {
            id: 1,
            title: 'Digital Marketing Specialist',
            company: 'TechCorp Solutions',
            location: 'Remote',
            type: 'Full-time',
            experience: 'Entry Level',
            salary: '$45,000 - $60,000',
            description: 'Join our marketing team to create engaging digital campaigns and drive brand awareness.',
            skills: ['SEO', 'Social Media', 'Content Marketing', 'Analytics'],
            posted: '2 days ago',
            source: 'linkedin',
            logo: '◎'
        },
        {
            id: 2,
            title: 'UI/UX Designer',
            company: 'Design Studio Pro',
            location: 'New York, NY',
            type: 'Full-time',
            experience: 'Mid Level',
            salary: '$65,000 - $85,000',
            description: 'Create intuitive user experiences and beautiful interfaces for web and mobile applications.',
            skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
            posted: '1 day ago',
            source: 'naukri',
            logo: '◈'
        },
        {
            id: 3,
            title: 'Content Writer',
            company: 'ContentMasters Inc',
            location: 'Remote',
            type: 'Contract',
            experience: 'Entry Level',
            salary: '$35,000 - $45,000',
            description: 'Write compelling content for blogs, websites, and marketing materials.',
            skills: ['SEO Writing', 'Copywriting', 'Blog Writing', 'Research'],
            posted: '3 days ago',
            source: 'linkedin',
            logo: '◇'
        },
        {
            id: 4,
            title: 'Business Analyst',
            company: 'Enterprise Solutions',
            location: 'San Francisco, CA',
            type: 'Full-time',
            experience: 'Mid Level',
            salary: '$70,000 - $90,000',
            description: 'Analyze business processes and requirements to drive digital transformation initiatives.',
            skills: ['Process Mapping', 'Requirements Analysis', 'Data Analysis', 'Stakeholder Management'],
            posted: '1 week ago',
            source: 'naukri',
            logo: '◎'
        }
    ];

    const mockInternships = [
        {
            id: 1,
            title: 'Marketing Intern',
            company: 'StartupHub',
            location: 'Remote',
            duration: '3 months',
            stipend: '$800/month',
            description: 'Learn digital marketing fundamentals while working on real campaigns.',
            skills: ['Social Media', 'Content Creation', 'Analytics'],
            posted: '1 day ago',
            logo: '◆'
        },
        {
            id: 2,
            title: 'Design Intern',
            company: 'Creative Agency',
            location: 'Los Angeles, CA',
            duration: '6 months',
            stipend: '$1,200/month',
            description: 'Work with senior designers on client projects and build your portfolio.',
            skills: ['Adobe Creative Suite', 'UI Design', 'Branding'],
            posted: '2 days ago',
            logo: '◈'
        },
        {
            id: 3,
            title: 'Content Writing Intern',
            company: 'Media House',
            location: 'Remote',
            duration: '4 months',
            stipend: '$600/month',
            description: 'Create content for various digital platforms and learn from experienced writers.',
            skills: ['Writing', 'Research', 'SEO'],
            posted: '5 days ago',
            logo: '◇'
        }
    ];

    useEffect(() => {
        // Simulate API loading
        setTimeout(() => {
            setJobs(mockJobs);
            setInternships(mockInternships);
            setLoading(false);
        }, 1000);
    }, []);

    const getRelevantJobs = () => {
        if (!selectedCourse && (!interests || interests.length === 0)) {
            return jobs;
        }

        return jobs.filter(job => {
            const courseMatch = selectedCourse &&
                job.skills.some(skill =>
                    selectedCourse.skills.some(courseSkill =>
                        courseSkill.toLowerCase().includes(skill.toLowerCase())
                    )
                );

            const interestMatch = interests && interests.some(interest =>
                job.skills.some(skill => skill.toLowerCase().includes(interest.toLowerCase())) ||
                job.title.toLowerCase().includes(interest.toLowerCase())
            );

            return courseMatch || interestMatch;
        });
    };

    const filteredJobs = getRelevantJobs().filter(job => {
        if (filters.location !== 'all' && !job.location.toLowerCase().includes(filters.location)) {
            return false;
        }
        if (filters.experience !== 'all' && job.experience !== filters.experience) {
            return false;
        }
        if (filters.type !== 'all' && job.type !== filters.type) {
            return false;
        }
        return true;
    });

    const handleApply = (job) => {
        // In real app, this would redirect to the job source
        const urls = {
            linkedin: `https://linkedin.com/jobs/search/?keywords=${encodeURIComponent(job.title)}`,
            naukri: `https://naukri.com/jobs-in-${job.location.toLowerCase().replace(/\s+/g, '-')}`
        };

        window.open(urls[job.source] || urls.linkedin, '_blank');
    };

    if (loading) {
        return (
            <div className="jobs-page">
                <div className="container">
                    <div className="loading-state">
                        <div className="loading-spinner"></div>
                        <p>Loading opportunities...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="jobs-page">
            <div className="container">
                <div className="jobs-header">
                    <h1 className="page-title">Career Opportunities</h1>
                    <p className="page-description">
                        Discover jobs and internships tailored to your skills and interests
                    </p>
                </div>

                {/* Tabs */}
                <div className="jobs-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'jobs' ? 'active' : ''}`}
                        onClick={() => setActiveTab('jobs')}
                    >
                        <span className="tab-icon">◎</span>
                        Jobs ({filteredJobs.length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'internships' ? 'active' : ''}`}
                        onClick={() => setActiveTab('internships')}
                    >
                        <span className="tab-icon">◐</span>
                        Internships ({internships.length})
                    </button>
                </div>

                {/* Filters */}
                {activeTab === 'jobs' && (
                    <div className="jobs-filters">
                        <div className="filter-group">
                            <label>Location</label>
                            <select
                                value={filters.location}
                                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                            >
                                <option value="all">All Locations</option>
                                <option value="remote">Remote</option>
                                <option value="new york">New York</option>
                                <option value="san francisco">San Francisco</option>
                                <option value="los angeles">Los Angeles</option>
                            </select>
                        </div>
                        <div className="filter-group">
                            <label>Experience</label>
                            <select
                                value={filters.experience}
                                onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                            >
                                <option value="all">All Levels</option>
                                <option value="Entry Level">Entry Level</option>
                                <option value="Mid Level">Mid Level</option>
                                <option value="Senior Level">Senior Level</option>
                            </select>
                        </div>
                        <div className="filter-group">
                            <label>Job Type</label>
                            <select
                                value={filters.type}
                                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                            >
                                <option value="all">All Types</option>
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                            </select>
                        </div>
                    </div>
                )}

                {/* Content */}
                <div className="jobs-content">
                    {activeTab === 'jobs' ? (
                        <div className="jobs-grid">
                            {filteredJobs.length > 0 ? (
                                filteredJobs.map(job => (
                                    <div key={job.id} className="job-card">
                                        <div className="job-header">
                                            <div className="company-logo">{job.logo}</div>
                                            <div className="job-source">
                                                <span className={`source-badge ${job.source}`}>
                                                    {job.source === 'linkedin' ? 'LinkedIn' : 'Naukri'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="job-info">
                                            <h3 className="job-title">{job.title}</h3>
                                            <p className="company-name">{job.company}</p>
                                            <div className="job-meta">
                                                <span className="job-location">📍 {job.location}</span>
                                                <span className="job-type">💼 {job.type}</span>
                                                <span className="job-experience">⭐ {job.experience}</span>
                                            </div>
                                            <p className="job-salary">{job.salary}</p>
                                            <p className="job-description">{job.description}</p>

                                            <div className="job-skills">
                                                {job.skills.map((skill, index) => (
                                                    <span key={index} className="skill-tag">{skill}</span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="job-footer">
                                            <span className="job-posted">{job.posted}</span>
                                            <button
                                                className="btn btn-primary apply-btn"
                                                onClick={() => handleApply(job)}
                                            >
                                                Apply Now
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="no-results">
                                    <div className="no-results-icon">😔</div>
                                    <h3>No jobs found</h3>
                                    <p>Try adjusting your filters or check back later for new opportunities</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="internships-grid">
                            {internships.map(internship => (
                                <div key={internship.id} className="internship-card">
                                    <div className="internship-header">
                                        <div className="company-logo">{internship.logo}</div>
                                        <div className="internship-badge">Internship</div>
                                    </div>

                                    <div className="internship-info">
                                        <h3 className="internship-title">{internship.title}</h3>
                                        <p className="company-name">{internship.company}</p>
                                        <div className="internship-meta">
                                            <span className="internship-location">📍 {internship.location}</span>
                                            <span className="internship-duration">⏱️ {internship.duration}</span>
                                        </div>
                                        <p className="internship-stipend">{internship.stipend}</p>
                                        <p className="internship-description">{internship.description}</p>

                                        <div className="internship-skills">
                                            {internship.skills.map((skill, index) => (
                                                <span key={index} className="skill-tag">{skill}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="internship-footer">
                                        <span className="internship-posted">{internship.posted}</span>
                                        <button className="btn btn-primary apply-btn">
                                            Apply Now
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Jobs;