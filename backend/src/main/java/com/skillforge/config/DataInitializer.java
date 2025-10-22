package com.skillforge.config;

import com.skillforge.model.Course;
import com.skillforge.model.CourseLevel;
import com.skillforge.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private CourseRepository courseRepository;

    @Override
    public void run(String... args) throws Exception {
        if (courseRepository.count() == 0) {
            initializeCourses();
            System.out.println("✅ Sample course data initialized!");
        }
    }

    private void initializeCourses() {
        List<Course> courses = Arrays.asList(
            createCourse("Digital Marketing Fundamentals", 
                "Master the essentials of digital marketing including SEO, social media, and content strategy",
                "Marketing", CourseLevel.BEGINNER, "8 weeks", 4.8, 2340, "🎯",
                Arrays.asList("SEO", "Social Media", "Content Marketing", "Analytics")),
            
            createCourse("UI/UX Design Mastery",
                "Learn user interface and experience design principles with hands-on projects",
                "Design", CourseLevel.INTERMEDIATE, "10 weeks", 4.9, 1890, "🎨",
                Arrays.asList("Figma", "User Research", "Prototyping", "Design Systems")),
            
            createCourse("Content Writing & Copywriting",
                "Develop compelling writing skills for web content, blogs, and marketing copy",
                "Writing", CourseLevel.BEGINNER, "6 weeks", 4.7, 3120, "✍️",
                Arrays.asList("SEO Writing", "Copywriting", "Blog Writing", "Email Marketing")),
            
            createCourse("Business Analysis Fundamentals",
                "Learn to analyze business processes and requirements for digital transformation",
                "Business", CourseLevel.INTERMEDIATE, "12 weeks", 4.6, 1560, "📊",
                Arrays.asList("Process Mapping", "Requirements Analysis", "Data Analysis", "Stakeholder Management")),
            
            createCourse("Graphic Design Essentials",
                "Master visual design principles and create stunning graphics for digital media",
                "Design", CourseLevel.BEGINNER, "8 weeks", 4.8, 2780, "🖼️",
                Arrays.asList("Adobe Photoshop", "Illustrator", "Color Theory", "Typography")),
            
            createCourse("Project Management Professional",
                "Learn modern project management methodologies and tools for successful delivery",
                "Management", CourseLevel.ADVANCED, "14 weeks", 4.9, 1240, "📋",
                Arrays.asList("Agile", "Scrum", "Risk Management", "Team Leadership")),
            
            createCourse("Social Media Management",
                "Build and manage engaging social media presence across multiple platforms",
                "Marketing", CourseLevel.INTERMEDIATE, "9 weeks", 4.7, 2100, "📱",
                Arrays.asList("Content Creation", "Community Management", "Analytics", "Paid Advertising")),
            
            createCourse("Data Analysis with Excel",
                "Master data analysis techniques using Microsoft Excel and visualization tools",
                "Analytics", CourseLevel.BEGINNER, "7 weeks", 4.6, 1890, "📈",
                Arrays.asList("Excel Functions", "Pivot Tables", "Data Visualization", "Statistical Analysis"))
        );

        courseRepository.saveAll(courses);
    }

    private Course createCourse(String title, String description, String category, 
                               CourseLevel level, String duration, Double rating, 
                               Integer students, String thumbnail, List<String> skills) {
        Course course = new Course(title, description, category, level);
        course.setDuration(duration);
        course.setRating(rating);
        course.setStudents(students);
        course.setThumbnail(thumbnail);
        course.setSkills(skills);
        return course;
    }
}