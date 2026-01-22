package com.homeservices.professionalservice.mapper;

import com.homeservices.professionalservice.dto.ProfessionalDTO;
import com.homeservices.professionalservice.entity.Professional;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ProfessionalMapper {
    ProfessionalDTO toDTO(Professional professional);

    Professional toEntity(ProfessionalDTO professionalDTO);
}
