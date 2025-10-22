package com.skillforge.service;

import com.skillforge.dto.ChatMessage;
import com.skillforge.dto.ChatResponse;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AIAssistantService {

    // In-memory storage for demo purposes - in production, use database
    private Map<Long, List<ChatMessage>> chatHistory = new HashMap<>();

    public ChatResponse processMessage(ChatMessage message) {
        try {
            // Store user message
            storeChatMessage(message);
            
            // Generate AI response
            String aiResponse = generateAIResponse(message.getContent(), message.getCourseContext());
            
            // Store AI response
            ChatMessage aiMessage = new ChatMessage(message.getUserId(), aiResponse, "ai");
            aiMessage.setCourseContext(message.getCourseContext());
            storeChatMessage(aiMessage);
            
            return new ChatResponse(aiResponse);
            
        } catch (Exception e) {
            return new ChatResponse("I'm sorry, I encountered an error. Please try again.", false);
        }
    }

    public ChatResponse processQuickQuestion(String question, Long userId) {
        ChatMessage message = new ChatMessage(userId, question, "user");
        return processMessage(message);
    }

    public List<ChatMessage> getChatHistory(Long userId) {
        return chatHistory.getOrDefault(userId, new ArrayList<>());
    }

    public void clearChatHistory(Long userId) {
        chatHistory.remove(userId);
    }

    private void storeChatMessage(ChatMessage message) {
        Long userId = message.getUserId();
        chatHistory.computeIfAbsent(userId, k -> new ArrayList<>()).add(message);
        
        // Keep only last 50 messages per user
        List<ChatMessage> userMessages = chatHistory.get(userId);
        if (userMessages.size() > 50) {
            userMessages.subList(0, userMessages.size() - 50).clear();
        }
    }

    private String generateAIResponse(String userMessage, String courseContext) {
        String message = userMessage.toLowerCase();
        
        // Context-aware responses
        Map<String, String[]> responses = new HashMap<>();
        
        responses.put("greeting", new String[]{
            "Hello! I'm here to help you with your learning journey. What can I assist you with today?",
            "Hi there! Ready to learn something new? I'm here to guide you through any questions you have."
        });
        
        responses.put("course", new String[]{
            "Great question about the course! This topic is fundamental to building your skills. Would you like me to explain any specific concept?",
            "I can help you understand the course material better. Which lesson or concept would you like me to break down for you?"
        });
        
        responses.put("career", new String[]{
            "Career development is exciting! Based on your learning path, I recommend focusing on practical projects and building a strong portfolio.",
            "The job market is great for these skills! I suggest completing projects, getting certifications, and networking in your field."
        });
        
        responses.put("study", new String[]{
            "Here are some effective study tips: 1) Set specific learning goals, 2) Practice regularly with hands-on projects, 3) Join online communities, 4) Take breaks to avoid burnout.",
            "For better retention, try the Feynman technique - explain concepts in simple terms as if teaching someone else."
        });
        
        responses.put("project", new String[]{
            "Projects are the best way to apply what you've learned! I recommend starting with beginner-friendly projects and gradually increasing complexity.",
            "Hands-on projects will help you build a portfolio. Focus on real-world applications that solve actual problems."
        });
        
        responses.put("tools", new String[]{
            "The right tools can make a huge difference in your learning and productivity. I can recommend specific tools based on your course.",
            "Each course has recommended tools that industry professionals use. Would you like suggestions for your current learning path?"
        });
        
        responses.put("interview", new String[]{
            "Interview preparation is crucial! Practice common questions, prepare STAR method examples, and research the company thoroughly.",
            "Mock interviews are great practice. Focus on clear communication, specific examples, and showing your problem-solving process."
        });
        
        responses.put("default", new String[]{
            "That's an interesting question! Let me help you with that. Could you provide more specific details about what you'd like to learn?",
            "I'm here to help! Can you tell me more about what you're trying to understand or accomplish?",
            "Great question! Based on your learning journey, here's what I recommend...",
            "I'd be happy to help you with that. Let me provide some guidance based on best practices in this field."
        });
        
        // Determine response type
        String responseType = "default";
        
        if (message.contains("hello") || message.contains("hi") || message.contains("hey")) {
            responseType = "greeting";
        } else if (message.contains("course") || message.contains("lesson") || message.contains("module")) {
            responseType = "course";
        } else if (message.contains("career") || message.contains("job") || message.contains("work")) {
            responseType = "career";
        } else if (message.contains("study") || message.contains("learn") || message.contains("tip")) {
            responseType = "study";
        } else if (message.contains("project") || message.contains("practice") || message.contains("build")) {
            responseType = "project";
        } else if (message.contains("tool") || message.contains("software") || message.contains("app")) {
            responseType = "tools";
        } else if (message.contains("interview") || message.contains("job interview") || message.contains("mock")) {
            responseType = "interview";
        }
        
        // Add course context if available
        String baseResponse = getRandomResponse(responses.get(responseType));
        
        if (courseContext != null && !courseContext.isEmpty()) {
            baseResponse += " Since you're working on " + courseContext + ", I can provide more specific guidance if needed.";
        }
        
        return baseResponse;
    }
    
    private String getRandomResponse(String[] responses) {
        if (responses == null || responses.length == 0) {
            return "I'm here to help! What would you like to know?";
        }
        return responses[(int) (Math.random() * responses.length)];
    }
}