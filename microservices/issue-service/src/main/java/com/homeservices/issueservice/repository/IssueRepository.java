package com.homeservices.issueservice.repository;

import com.homeservices.issueservice.entity.Issue;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IssueRepository extends JpaRepository<Issue, Long> {
}
