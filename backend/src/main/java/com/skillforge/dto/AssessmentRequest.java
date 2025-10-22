package com.skillforge.dto;

import java.util.List;

public class AssessmentRequest {
    private Long userId;
    private List<String> interests;
    private String experience;
    private List<String> goals;
    private String timeCommitment;
    
    // Constructors
    public AssessmentRequest() {}
    
    public AssessmentRequest(Long userId, List<String> interests, String experience) {
        this.userId = userId;
        this.interests = interests;
        this.experience = experience;
    }
    
    // Getters and Setters
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    
    public List<String> getInterests() { return interests; }
    public void setInterests(List<String> interests) { this.interests = interests; }
    
    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }
    
    public List<String> getGoals() { return goals; }
    public void setGoals(List<String> goals) { this.goals = goals; }
    
    public String getTimeCommitment() { return timeCommitment; }
    public void setTimeCommitment(String timeCommitment) { this.timeCommitment = timeCommitment; }
}