package com.homeservices.issueservice.mapper;

import com.homeservices.issueservice.dto.IssueDTO;
import com.homeservices.issueservice.entity.Issue;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface IssueMapper {
    IssueDTO toDTO(Issue issue);

    Issue toEntity(IssueDTO issueDTO);
}
