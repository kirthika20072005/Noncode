package com.skillforge.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "assessments")
public class Assessment {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
    
    @ElementCollection
    @CollectionTable(name = "assessment_interests", joinColumns = @JoinColumn(name = "assessment_id"))
    @Column(name = "interest")
    private List<String> interests;
    
    @Enumerated(EnumType.STRING)
    private CourseLevel experienceLevel;
    
    @ElementCollection
    @CollectionTable(name = "assessment_goals", joinColumns = @JoinColumn(name = "assessment_id"))
    @Column(name = "goal")
    private List<String> goals;
    
    private String timeCommitment;
    
    @Column(name = "completed_at")
    private LocalDateTime completedAt;
    
    // Constructors
    public Assessment() {
        this.completedAt = LocalDateTime.now();
    }
    
    public Assessment(User user, List<String> interests, CourseLevel experienceLevel) {
        this();
        this.user = user;
        this.interests = interests;
        this.experienceLevel = experienceLevel;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    
    public List<String> getInterests() { return interests; }
    public void setInterests(List<String> interests) { this.interests = interests; }
    
    public CourseLevel getExperienceLevel() { return experienceLevel; }
    public void setExperienceLevel(CourseLevel experienceLevel) { this.experienceLevel = experienceLevel; }
    
    public List<String> getGoals() { return goals; }
    public void setGoals(List<String> goals) { this.goals = goals; }
    
    public String getTimeCommitment() { return timeCommitment; }
    public void setTimeCommitment(String timeCommitment) { this.timeCommitment = timeCommitment; }
    
    public LocalDateTime getCompletedAt() { return completedAt; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }
}