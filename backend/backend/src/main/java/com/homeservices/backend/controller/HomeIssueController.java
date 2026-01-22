package com.homeservices.backend.controller;

import com.homeservices.backend.dto.IssueDTO;
import com.homeservices.backend.exception.ResourceNotFoundException;
import com.homeservices.backend.mapper.IssueMapper;
import com.homeservices.backend.model.Issue;
import com.homeservices.backend.model.User;
import com.homeservices.backend.repository.IssueRepository;
import com.homeservices.backend.repository.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/issues")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class HomeIssueController {

    private final IssueRepository issueRepository;
    private final UserRepository userRepository;
    private final IssueMapper issueMapper;

    @GetMapping
    public ResponseEntity<List<IssueDTO>> getAllIssues() {
        List<IssueDTO> issues = issueRepository.findAll()
                .stream()
                .map(issueMapper::toDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(issues);
    }

    @GetMapping("/{id}")
    public ResponseEntity<IssueDTO> getIssueById(@PathVariable Long id) {
        Issue issue = issueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with id: " + id));
        return ResponseEntity.ok(issueMapper.toDTO(issue));
    }

    @PostMapping
    public ResponseEntity<IssueDTO> postIssue(@Valid @RequestBody IssueDTO issueDTO) {
        User user = null;
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            if (authentication != null && authentication.isAuthenticated()
                    && !authentication.getName().equals("anonymousUser")) {
                String username = authentication.getName();
                user = userRepository.findByUsername(username).orElse(null);
            }
        } catch (Exception e) {
            // Continue without user
        }

        Issue issue = issueMapper.toEntity(issueDTO);
        issue.setPostedBy(user);
        issue.setStatus("Open");
        issue.setAccepted(false);

        Issue savedIssue = issueRepository.save(issue);
        return ResponseEntity.ok(issueMapper.toDTO(savedIssue));
    }

    @PutMapping("/{id}")
    public ResponseEntity<IssueDTO> updateIssue(@PathVariable Long id, @Valid @RequestBody IssueDTO issueDTO) {
        Issue issue = issueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with id: " + id));

        issue.setTitle(issueDTO.getTitle());
        issue.setDescription(issueDTO.getDescription());
        issue.setCategory(issueDTO.getCategory());
        issue.setLocation(issueDTO.getLocation());
        issue.setStatus(issueDTO.getStatus());

        Issue updatedIssue = issueRepository.save(issue);
        return ResponseEntity.ok(issueMapper.toDTO(updatedIssue));
    }

    @PutMapping("/{id}/assign/{professionalId}")
    public ResponseEntity<IssueDTO> assignProfessional(
            @PathVariable Long id,
            @PathVariable Long professionalId) {
        Issue issue = issueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with id: " + id));

        issue.setAccepted(true);
        Issue updatedIssue = issueRepository.save(issue);
        return ResponseEntity.ok(issueMapper.toDTO(updatedIssue));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIssue(@PathVariable Long id) {
        if (!issueRepository.existsById(id)) {
            throw new ResourceNotFoundException("Issue not found with id: " + id);
        }
        issueRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
