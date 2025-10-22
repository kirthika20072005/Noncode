package com.skillforge.repository;

import com.skillforge.model.Assessment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AssessmentRepository extends JpaRepository<Assessment, Long> {
    
    Optional<Assessment> findTopByUserIdOrderByCompletedAtDesc(Long userId);
    
    void deleteByUserId(Long userId);
}