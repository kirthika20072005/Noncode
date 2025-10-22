package com.skillforge.controller;

import com.skillforge.dto.AssessmentRequest;
import com.skillforge.dto.AssessmentResponse;
import com.skillforge.service.AssessmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/assessment")
@CrossOrigin(origins = "http://localhost:3000")
public class AssessmentController {

    @Autowired
    private AssessmentService assessmentService;

    @PostMapping("/submit")
    public ResponseEntity<AssessmentResponse> submitAssessment(@RequestBody AssessmentRequest request) {
        AssessmentResponse response = assessmentService.processAssessment(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<AssessmentResponse> getUserAssessment(@PathVariable Long userId) {
        AssessmentResponse response = assessmentService.getUserLatestAssessment(userId);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/retake/{userId}")
    public ResponseEntity<Void> retakeAssessment(@PathVariable Long userId) {
        assessmentService.resetUserAssessment(userId);
        return ResponseEntity.ok().build();
    }
}