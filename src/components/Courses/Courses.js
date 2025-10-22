import React, { useState, useEffect } from 'react';
import './Courses.css';
import CourseCard from './CourseCard';
import { coursesData, categories, skillLevels } from '../../data/coursesData';
import { useUser } from '../../contexts/UserContext';

const Courses = () => {
    const [filteredCourses, setFilteredCourses] = useState(coursesData);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedLevel, setSelectedLevel] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('popular');
    const { selectedCourse, interests } = useUser();

    useEffect(() => {
        filterCourses();
    }, [selectedCategory, selectedLevel, searchTerm, sortBy]);

    const filterCourses = () => {
        let filtered = [...coursesData];

        // Filter by category
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(course =>
                course.category.toLowerCase() === selectedCategory.toLowerCase()
            );
        }

        // Filter by level
        if (selectedLevel !== 'all') {
            filtered = filtered.filter(course => course.level === selectedLevel);
        }

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(course =>
                course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
            );
        }

        // Sort courses
        switch (sortBy) {
            case 'popular':
                filtered.sort((a, b) => b.students - a.students);
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                filtered.sort((a, b) => b.id - a.id);
                break;
            case 'duration':
                filtered.sort((a, b) => {
                    const getDurationWeeks = (duration) => parseInt(duration.split(' ')[0]);
                    return getDurationWeeks(a.duration) - getDurationWeeks(b.duration);
                });
                break;
            default:
                break;
        }

        setFilteredCourses(filtered);
    };

    const getRecommendedCourses = () => {
        if (!interests || interests.length === 0) return [];

        return coursesData.filter(course =>
            interests.some(interest =>
                course.category.toLowerCase().includes(interest.toLowerCase()) ||
                course.skills.some(skill => skill.toLowerCase().includes(interest.toLowerCase()))
            )
        ).slice(0, 3);
    };

    const recommendedCourses = getRecommendedCourses();

    return (
        <div className="courses-page">
            <div className="container">
                {/* Header */}
                <div className="courses-header">
                    <h1 className="page-title">Explore Courses</h1>
                    <p className="page-description">
                        Discover our comprehensive collection of non-coding courses designed to boost your career
                    </p>
                </div>

                {/* Recommended Courses */}
                {recommendedCourses.length > 0 && (
                    <section className="recommended-section">
                        <h2 className="section-title">
                            <span className="title-icon">◉</span>
                            Recommended for You
                        </h2>
                        <div className="recommended-grid">
                            {recommendedCourses.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    </section>
                )}

                {/* Filters and Search */}
                <div className="courses-controls">
                    <div className="search-section">
                        <div className="search-box">
                            <span className="search-icon">◎</span>
                            <input
                                type="text"
                                placeholder="Search courses, skills, or topics..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </div>
                    </div>

                    <div className="filters-section">
                        <div className="filter-group">
                            <label className="filter-label">Category</label>
                            <div className="category-filters">
                                {categories.map(category => (
                                    <button
                                        key={category.id}
                                        className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                                        onClick={() => setSelectedCategory(category.id)}
                                    >
                                        <span className="filter-icon">{category.icon}</span>
                                        <span className="filter-text">{category.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="filter-group">
                            <label className="filter-label">Skill Level</label>
                            <div className="level-filters">
                                {skillLevels.map(level => (
                                    <button
                                        key={level.id}
                                        className={`level-btn ${selectedLevel === level.id ? 'active' : ''}`}
                                        style={{
                                            backgroundColor: selectedLevel === level.id ? level.color : 'transparent',
                                            color: selectedLevel === level.id ? 'white' : level.color,
                                            borderColor: level.color
                                        }}
                                        onClick={() => setSelectedLevel(level.id)}
                                    >
                                        {level.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="filter-group">
                            <label className="filter-label">Sort By</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="sort-select"
                            >
                                <option value="popular">Most Popular</option>
                                <option value="rating">Highest Rated</option>
                                <option value="newest">Newest</option>
                                <option value="duration">Shortest Duration</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Results */}
                <div className="courses-results">
                    <div className="results-header">
                        <h2 className="results-title">
                            {filteredCourses.length} Course{filteredCourses.length !== 1 ? 's' : ''} Found
                        </h2>
                        {(selectedCategory !== 'all' || selectedLevel !== 'all' || searchTerm) && (
                            <button
                                className="clear-filters-btn"
                                onClick={() => {
                                    setSelectedCategory('all');
                                    setSelectedLevel('all');
                                    setSearchTerm('');
                                }}
                            >
                                Clear Filters
                            </button>
                        )}
                    </div>

                    {filteredCourses.length > 0 ? (
                        <div className="courses-grid">
                            {filteredCourses.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <div className="no-results-icon">◯</div>
                            <h3>No courses found</h3>
                            <p>Try adjusting your filters or search terms</p>
                            <button
                                className="btn btn-primary"
                                onClick={() => {
                                    setSelectedCategory('all');
                                    setSelectedLevel('all');
                                    setSearchTerm('');
                                }}
                            >
                                Show All Courses
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Courses;