package com.homeservices.professionalservice.repository;

import com.homeservices.professionalservice.entity.Professional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProfessionalRepository extends JpaRepository<Professional, Long> {
}
