package com.homeservices.backend.service;

import com.homeservices.backend.controller.AuthDtos.*;
import com.homeservices.backend.exception.BadRequestException;
import com.homeservices.backend.exception.UnauthorizedException;
import com.homeservices.backend.model.Role;
import com.homeservices.backend.model.User;
import com.homeservices.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationService {
        private final UserRepository repository;
        private final PasswordEncoder passwordEncoder;
        private final JwtService jwtService;
        private final AuthenticationManager authenticationManager;

        public AuthenticationResponse register(RegisterRequest request) {
                if (repository.findByUsername(request.getUsername()).isPresent()) {
                        throw new BadRequestException("Username already exists");
                }

                var role = Role.valueOf(request.getRole().toUpperCase());
                var user = User.builder()
                                .username(request.getUsername())
                                .password(passwordEncoder.encode(request.getPassword()))
                                .address(request.getAddress())
                                .role(role)
                                .build();
                repository.save(user);
                var jwtToken = jwtService.generateToken(user);
                return AuthenticationResponse.builder()
                                .token(jwtToken)
                                .build();
        }

        public AuthenticationResponse authenticate(AuthenticationRequest request) {
                try {
                        authenticationManager.authenticate(
                                        new UsernamePasswordAuthenticationToken(
                                                        request.getUsername(),
                                                        request.getPassword()));
                } catch (Exception e) {
                        throw new UnauthorizedException("Invalid username or password");
                }
                var user = repository.findByUsername(request.getUsername())
                                .orElseThrow(() -> new UnauthorizedException("User not found"));
                var jwtToken = jwtService.generateToken(user);
                return AuthenticationResponse.builder()
                                .token(jwtToken)
                                .build();
        }
}
