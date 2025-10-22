package com.skillforge.model;

import jakarta.persistence.*;

@Entity
@Table(name = "videos")
public class Video {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String title;
    private String duration;
    private String youtubeId;
    private String description;
    private Integer orderIndex;
    
    @ManyToOne
    @JoinColumn(name = "course_id")
    private Course course;
    
    // Constructors
    public Video() {}
    
    public Video(String title, String duration, String youtubeId, Course course) {
        this.title = title;
        this.duration = duration;
        this.youtubeId = youtubeId;
        this.course = course;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }
    
    public String getYoutubeId() { return youtubeId; }
    public void setYoutubeId(String youtubeId) { this.youtubeId = youtubeId; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }
    
    public Course getCourse() { return course; }
    public void setCourse(Course course) { this.course = course; }
}