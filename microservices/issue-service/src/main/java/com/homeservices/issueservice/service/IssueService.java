package com.homeservices.issueservice.service;

import com.homeservices.issueservice.dto.IssueDTO;
import com.homeservices.issueservice.entity.Issue;
import com.homeservices.issueservice.mapper.IssueMapper;
import com.homeservices.issueservice.repository.IssueRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class IssueService {
    private final IssueRepository issueRepository;
    private final IssueMapper issueMapper;

    public List<IssueDTO> getAllIssues() {
        return issueRepository.findAll()
                .stream()
                .map(issueMapper::toDTO)
                .collect(Collectors.toList());
    }

    public IssueDTO getIssueById(Long id) {
        Issue issue = issueRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Issue not found with id: " + id));
        return issueMapper.toDTO(issue);
    }

    public IssueDTO createIssue(IssueDTO issueDTO) {
        Issue issue = issueMapper.toEntity(issueDTO);
        issue.setStatus("Open");
        issue.setAccepted(false);
        Issue savedIssue = issueRepository.save(issue);
        return issueMapper.toDTO(savedIssue);
    }

    public IssueDTO updateIssue(Long id, IssueDTO issueDTO) {
        Issue issue = issueRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Issue not found with id: " + id));
        issue.setTitle(issueDTO.getTitle());
        issue.setDescription(issueDTO.getDescription());
        issue.setCategory(issueDTO.getCategory());
        issue.setLocation(issueDTO.getLocation());
        issue.setStatus(issueDTO.getStatus());
        issue.setAccepted(issueDTO.isAccepted());
        Issue updatedIssue = issueRepository.save(issue);
        return issueMapper.toDTO(updatedIssue);
    }

    public void deleteIssue(Long id) {
        issueRepository.deleteById(id);
    }
}
