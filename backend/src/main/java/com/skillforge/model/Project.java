package com.skillforge.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "projects")
public class Project {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String title;
    private String description;
    private String difficulty;
    private String duration;
    private String thumbnail;
    
    @ElementCollection
    @CollectionTable(name = "project_skills", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "skill")
    private List<String> skills;
    
    @ElementCollection
    @CollectionTable(name = "project_tools", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "tool")
    private List<String> tools;
    
    @ElementCollection
    @CollectionTable(name = "project_deliverables", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "deliverable")
    private List<String> deliverables;
    
    @ManyToOne
    @JoinColumn(name = "course_id")
    private Course course;
    
    // Constructors
    public Project() {}
    
    public Project(String title, String description, String difficulty, Course course) {
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.course = course;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }
    
    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }
    
    public String getThumbnail() { return thumbnail; }
    public void setThumbnail(String thumbnail) { this.thumbnail = thumbnail; }
    
    public List<String> getSkills() { return skills; }
    public void setSkills(List<String> skills) { this.skills = skills; }
    
    public List<String> getTools() { return tools; }
    public void setTools(List<String> tools) { this.tools = tools; }
    
    public List<String> getDeliverables() { return deliverables; }
    public void setDeliverables(List<String> deliverables) { this.deliverables = deliverables; }
    
    public Course getCourse() { return course; }
    public void setCourse(Course course) { this.course = course; }
}