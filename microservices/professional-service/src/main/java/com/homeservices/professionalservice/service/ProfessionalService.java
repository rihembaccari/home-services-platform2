package com.homeservices.professionalservice.service;

import com.homeservices.professionalservice.dto.ProfessionalDTO;
import com.homeservices.professionalservice.entity.Professional;
import com.homeservices.professionalservice.mapper.ProfessionalMapper;
import com.homeservices.professionalservice.repository.ProfessionalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProfessionalService {
    private final ProfessionalRepository professionalRepository;
    private final ProfessionalMapper professionalMapper;

    public List<ProfessionalDTO> getAllProfessionals() {
        return professionalRepository.findAll()
                .stream()
                .map(professionalMapper::toDTO)
                .collect(Collectors.toList());
    }

    public ProfessionalDTO getProfessionalById(Long id) {
        Professional professional = professionalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Professional not found with id: " + id));
        return professionalMapper.toDTO(professional);
    }

    public ProfessionalDTO createProfessional(ProfessionalDTO professionalDTO) {
        Professional professional = professionalMapper.toEntity(professionalDTO);
        Professional savedProfessional = professionalRepository.save(professional);
        return professionalMapper.toDTO(savedProfessional);
    }

    public ProfessionalDTO updateProfessional(Long id, ProfessionalDTO professionalDTO) {
        Professional professional = professionalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Professional not found with id: " + id));
        professional.setEmail(professionalDTO.getEmail());
        professional.setAddress(professionalDTO.getAddress());
        professional.setSpecialization(professionalDTO.getSpecialization());
        professional.setExperience(professionalDTO.getExperience());
        Professional updatedProfessional = professionalRepository.save(professional);
        return professionalMapper.toDTO(updatedProfessional);
    }

    public void deleteProfessional(Long id) {
        professionalRepository.deleteById(id);
    }
}
