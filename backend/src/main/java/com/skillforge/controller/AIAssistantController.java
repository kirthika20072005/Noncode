package com.skillforge.controller;

import com.skillforge.dto.ChatMessage;
import com.skillforge.dto.ChatResponse;
import com.skillforge.service.AIAssistantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ai-assistant")
@CrossOrigin(origins = "http://localhost:3000")
public class AIAssistantController {

    @Autowired
    private AIAssistantService aiAssistantService;

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(@RequestBody ChatMessage message) {
        ChatResponse response = aiAssistantService.processMessage(message);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/chat-history/{userId}")
    public ResponseEntity<List<ChatMessage>> getChatHistory(@PathVariable Long userId) {
        List<ChatMessage> history = aiAssistantService.getChatHistory(userId);
        return ResponseEntity.ok(history);
    }

    @PostMapping("/quick-question")
    public ResponseEntity<ChatResponse> quickQuestion(@RequestParam String question, @RequestParam Long userId) {
        ChatResponse response = aiAssistantService.processQuickQuestion(question, userId);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/chat-history/{userId}")
    public ResponseEntity<Void> clearChatHistory(@PathVariable Long userId) {
        aiAssistantService.clearChatHistory(userId);
        return ResponseEntity.ok().build();
    }
}