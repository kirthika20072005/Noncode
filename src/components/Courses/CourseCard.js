import React from 'react';
import { Link } from 'react-router-dom';
import './CourseCard.css';

const CourseCard = ({ course }) => {
    const getLevelColor = (level) => {
        switch (level) {
            case 'beginner': return '#2ecc71';
            case 'intermediate': return '#f39c12';
            case 'advanced': return '#e74c3c';
            default: return '#667eea';
        }
    };

    const formatStudents = (count) => {
        if (count >= 1000) {
            return `${(count / 1000).toFixed(1)}k`;
        }
        return count.toString();
    };

    return (
        <div className="course-card hover-scale">
            <div className="course-thumbnail">
                <span className="course-icon">{course.thumbnail}</span>
                <div className="course-level" style={{ backgroundColor: getLevelColor(course.level) }}>
                    {course.level}
                </div>
            </div>

            <div className="course-content">
                <div className="course-category">{course.category}</div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-description">{course.description}</p>

                <div className="course-skills">
                    {course.skills.slice(0, 3).map((skill, index) => (
                        <span key={index} className="skill-tag">{skill}</span>
                    ))}
                    {course.skills.length > 3 && (
                        <span className="skill-tag more">+{course.skills.length - 3}</span>
                    )}
                </div>

                <div className="course-meta">
                    <div className="course-rating">
                        <span className="rating-stars">⭐</span>
                        <span className="rating-value">{course.rating}</span>
                    </div>
                    <div className="course-students">
                        <span className="students-icon">👥</span>
                        <span className="students-count">{formatStudents(course.students)}</span>
                    </div>
                    <div className="course-duration">
                        <span className="duration-icon">⏱️</span>
                        <span className="duration-text">{course.duration}</span>
                    </div>
                </div>

                <div className="course-actions">
                    <Link to={`/courses/${course.id}`} className="btn btn-primary course-btn">
                        Start Learning
                    </Link>
                    <button className="btn-icon bookmark-btn" title="Bookmark Course">
                        🔖
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;