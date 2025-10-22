package com.skillforge;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.CrossOrigin;

@SpringBootApplication
@CrossOrigin(origins = "http://localhost:3000")
public class SkillforgeBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(SkillforgeBackendApplication.class, args);
        System.out.println("🚀 SkillForge Backend API is running on http://localhost:8080");
        System.out.println("📚 API Documentation: http://localhost:8080/api/docs");
        System.out.println("🔥 Firebase integration ready!");
    }
}