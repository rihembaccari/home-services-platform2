package com.homeservices.professionalservice.controller;

import com.homeservices.professionalservice.dto.ProfessionalDTO;
import com.homeservices.professionalservice.service.ProfessionalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/professionals")
@RequiredArgsConstructor
public class ProfessionalController {
    private final ProfessionalService professionalService;

    @GetMapping
    public ResponseEntity<List<ProfessionalDTO>> getAllProfessionals() {
        return ResponseEntity.ok(professionalService.getAllProfessionals());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProfessionalDTO> getProfessionalById(@PathVariable Long id) {
        return ResponseEntity.ok(professionalService.getProfessionalById(id));
    }

    @PostMapping
    public ResponseEntity<ProfessionalDTO> createProfessional(@Valid @RequestBody ProfessionalDTO professionalDTO) {
        return ResponseEntity.status(HttpStatus.CREATED).body(professionalService.createProfessional(professionalDTO));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProfessionalDTO> updateProfessional(@PathVariable Long id,
            @Valid @RequestBody ProfessionalDTO professionalDTO) {
        return ResponseEntity.ok(professionalService.updateProfessional(id, professionalDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProfessional(@PathVariable Long id) {
        professionalService.deleteProfessional(id);
        return ResponseEntity.noContent().build();
    }
}
