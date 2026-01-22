package com.homeservices.backend.mapper;

import com.homeservices.backend.dto.IssueDTO;
import com.homeservices.backend.model.Issue;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface IssueMapper {

    @Mapping(target = "postedById", source = "postedBy.id")
    @Mapping(target = "postedByUsername", source = "postedBy.username")
    IssueDTO toDTO(Issue issue);

    @Mapping(target = "postedBy", ignore = true)
    Issue toEntity(IssueDTO issueDTO);
}
