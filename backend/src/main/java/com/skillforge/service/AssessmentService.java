package com.skillforge.service;

import com.skillforge.dto.AssessmentRequest;
import com.skillforge.dto.AssessmentResponse;
import com.skillforge.model.Assessment;
import com.skillforge.model.Course;
import com.skillforge.model.CourseLevel;
import com.skillforge.model.User;
import com.skillforge.repository.AssessmentRepository;
import com.skillforge.repository.CourseRepository;
import com.skillforge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class AssessmentService {

    @Autowired
    private AssessmentRepository assessmentRepository;
    
    @Autowired
    private CourseRepository courseRepository;
    
    @Autowired
    private UserRepository userRepository;

    public AssessmentResponse processAssessment(AssessmentRequest request) {
        try {
            // Map experience to skill level
            CourseLevel skillLevel = mapExperienceToLevel(request.getExperience());
            
            // Create assessment record
            Assessment assessment = new Assessment();
            assessment.setInterests(request.getInterests());
            assessment.setExperienceLevel(skillLevel);
            assessment.setGoals(request.getGoals());
            assessment.setTimeCommitment(request.getTimeCommitment());
            
            // If user exists, associate with assessment
            if (request.getUserId() != null) {
                Optional<User> userOpt = userRepository.findById(request.getUserId());
                if (userOpt.isPresent()) {
                    User user = userOpt.get();
                    assessment.setUser(user);
                    
                    // Update user profile
                    user.setInterests(request.getInterests());
                    user.setSkillLevel(skillLevel);
                    userRepository.save(user);
                }
            }
            
            Assessment savedAssessment = assessmentRepository.save(assessment);
            
            // Generate course recommendations
            List<Course> recommendedCourses = generateRecommendations(request.getInterests(), skillLevel);
            
            // Build response
            AssessmentResponse response = new AssessmentResponse(true, "Assessment completed successfully!");
            response.setAssessmentId(savedAssessment.getId());
            response.setSkillLevel(skillLevel.toString().toLowerCase());
            response.setInterests(request.getInterests());
            response.setRecommendedCourses(recommendedCourses);
            
            return response;
            
        } catch (Exception e) {
            return new AssessmentResponse(false, "Error processing assessment: " + e.getMessage());
        }
    }

    public AssessmentResponse getUserLatestAssessment(Long userId) {
        Optional<Assessment> latestAssessment = assessmentRepository.findTopByUserIdOrderByCompletedAtDesc(userId);
        
        if (latestAssessment.isPresent()) {
            Assessment assessment = latestAssessment.get();
            List<Course> recommendedCourses = generateRecommendations(assessment.getInterests(), assessment.getExperienceLevel());
            
            AssessmentResponse response = new AssessmentResponse(true, "Assessment found");
            response.setAssessmentId(assessment.getId());
            response.setSkillLevel(assessment.getExperienceLevel().toString().toLowerCase());
            response.setInterests(assessment.getInterests());
            response.setRecommendedCourses(recommendedCourses);
            
            return response;
        }
        
        return new AssessmentResponse(false, "No assessment found for user");
    }

    public void resetUserAssessment(Long userId) {
        assessmentRepository.deleteByUserId(userId);
    }

    private CourseLevel mapExperienceToLevel(String experience) {
        if (experience == null) return CourseLevel.BEGINNER;
        
        switch (experience.toLowerCase()) {
            case "beginner":
            case "some-knowledge":
                return CourseLevel.BEGINNER;
            case "intermediate":
                return CourseLevel.INTERMEDIATE;
            case "advanced":
                return CourseLevel.ADVANCED;
            default:
                return CourseLevel.BEGINNER;
        }
    }

    private List<Course> generateRecommendations(List<String> interests, CourseLevel skillLevel) {
        List<Course> allCourses = courseRepository.findAll();
        
        return allCourses.stream()
            .filter(course -> {
                // Match by skill level
                boolean levelMatch = course.getLevel() == skillLevel;
                
                // Match by interests
                boolean interestMatch = interests.stream()
                    .anyMatch(interest -> 
                        course.getCategory().toLowerCase().contains(interest.toLowerCase()) ||
                        course.getSkills().stream().anyMatch(skill -> 
                            skill.toLowerCase().contains(interest.toLowerCase())
                        )
                    );
                
                return levelMatch || interestMatch;
            })
            .limit(4)
            .collect(Collectors.toList());
    }
}