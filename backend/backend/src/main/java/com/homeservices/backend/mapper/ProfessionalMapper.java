package com.homeservices.backend.mapper;

import com.homeservices.backend.dto.ProfessionalDTO;
import com.homeservices.backend.model.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ProfessionalMapper {

    @Mapping(target = "email", source = "username")
    @Mapping(target = "specialization", constant = "General")
    @Mapping(target = "experience", constant = "N/A")
    ProfessionalDTO toDTO(User user);

    @Mapping(target = "password", ignore = true)
    User toEntity(ProfessionalDTO professionalDTO);
}
