package com.skillforge.dto;

import java.time.LocalDateTime;

public class ChatMessage {
    private Long id;
    private Long userId;
    private String content;
    private String type; // 'user' or 'ai'
    private LocalDateTime timestamp;
    private String courseContext;
    
    // Constructors
    public ChatMessage() {
        this.timestamp = LocalDateTime.now();
    }
    
    public ChatMessage(Long userId, String content, String type) {
        this();
        this.userId = userId;
        this.content = content;
        this.type = type;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    
    public String getCourseContext() { return courseContext; }
    public void setCourseContext(String courseContext) { this.courseContext = courseContext; }
}