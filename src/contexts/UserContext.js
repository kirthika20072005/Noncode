import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const UserContext = createContext();

export const useUser = () => {
    return useContext(UserContext);
};

export const UserProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const [userProfile, setUserProfile] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [skillLevel, setSkillLevel] = useState('beginner');
    const [interests, setInterests] = useState([]);
    const [completedAssessments, setCompletedAssessments] = useState([]);
    const [watchHistory, setWatchHistory] = useState([]);

    useEffect(() => {
        if (currentUser) {
            // Load user profile from Firebase
            loadUserProfile();
        }
    }, [currentUser]);

    const loadUserProfile = async () => {
        // Implementation to load user data from Firebase
        // This would fetch user preferences, course progress, etc.
    };

    const updateUserProfile = (updates) => {
        setUserProfile(prev => ({ ...prev, ...updates }));
        // Save to Firebase
    };

    const selectCourse = (course) => {
        setSelectedCourse(course);
        // Save to Firebase
    };

    const addToWatchHistory = (video) => {
        setWatchHistory(prev => [video, ...prev.slice(0, 49)]); // Keep last 50 videos
        // Save to Firebase
    };

    const value = {
        userProfile,
        selectedCourse,
        skillLevel,
        interests,
        completedAssessments,
        watchHistory,
        updateUserProfile,
        selectCourse,
        setSkillLevel,
        setInterests,
        setCompletedAssessments,
        addToWatchHistory
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};