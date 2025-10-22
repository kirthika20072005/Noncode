package com.skillforge.dto;

import com.skillforge.model.Course;
import java.util.List;

public class AssessmentResponse {
    private Long assessmentId;
    private String skillLevel;
    private List<String> interests;
    private List<Course> recommendedCourses;
    private String message;
    private boolean success;
    
    // Constructors
    public AssessmentResponse() {}
    
    public AssessmentResponse(boolean success, String message) {
        this.success = success;
        this.message = message;
    }
    
    // Getters and Setters
    public Long getAssessmentId() { return assessmentId; }
    public void setAssessmentId(Long assessmentId) { this.assessmentId = assessmentId; }
    
    public String getSkillLevel() { return skillLevel; }
    public void setSkillLevel(String skillLevel) { this.skillLevel = skillLevel; }
    
    public List<String> getInterests() { return interests; }
    public void setInterests(List<String> interests) { this.interests = interests; }
    
    public List<Course> getRecommendedCourses() { return recommendedCourses; }
    public void setRecommendedCourses(List<Course> recommendedCourses) { this.recommendedCourses = recommendedCourses; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    
    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }
}