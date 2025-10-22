package com.skillforge.dto;

import java.time.LocalDateTime;

public class ChatResponse {
    private String content;
    private String type;
    private LocalDateTime timestamp;
    private boolean success;
    private String context;
    
    // Constructors
    public ChatResponse() {
        this.timestamp = LocalDateTime.now();
        this.type = "ai";
        this.success = true;
    }
    
    public ChatResponse(String content) {
        this();
        this.content = content;
    }
    
    public ChatResponse(String content, boolean success) {
        this(content);
        this.success = success;
    }
    
    // Getters and Setters
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    
    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }
    
    public String getContext() { return context; }
    public void setContext(String context) { this.context = context; }
}