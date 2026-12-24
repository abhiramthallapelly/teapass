package com.teapass.service;

import com.teapass.dto.AuthDtos.*;
import com.teapass.entity.CustomerProfile;
import com.teapass.entity.Role;
import com.teapass.entity.User;
import com.teapass.exception.BadRequestException;
import com.teapass.exception.ResourceNotFoundException;
import com.teapass.repository.CustomerProfileRepository;
import com.teapass.repository.UserRepository;
import com.teapass.security.CustomUserPrincipal;
import com.teapass.security.JwtUtils;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final CustomerProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;

    public AuthService(UserRepository userRepository,
                       CustomerProfileRepository profileRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtUtils jwtUtils) {
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtils = jwtUtils;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new BadRequestException("An account with email " + request.email() + " already exists.");
        }

        Role role = request.role() != null ? request.role() : Role.ROLE_CUSTOMER;

        User user = new User(
                request.email().trim().toLowerCase(),
                passwordEncoder.encode(request.password()),
                request.fullName().trim(),
                request.phone(),
                role
        );

        user = userRepository.save(user);

        if (role == Role.ROLE_CUSTOMER) {
            CustomerProfile profile = new CustomerProfile(user, "Mumbai", "", "");
            profileRepository.save(profile);
        }

        CustomUserPrincipal principal = new CustomUserPrincipal(user);
        String token = jwtUtils.generateToken(principal, user.getId(), user.getRole().name(), user.getFullName());

        return new AuthResponse(token, user.getId(), user.getEmail(), user.getFullName(), user.getPhone(), user.getRole().name());
    }

    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email().trim().toLowerCase(), request.password())
        );

        CustomUserPrincipal principal = (CustomUserPrincipal) authentication.getPrincipal();
        User user = userRepository.findByEmail(request.email().trim().toLowerCase())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!user.isActive()) {
            throw new BadRequestException("Your account is currently disabled. Please contact support.");
        }

        String token = jwtUtils.generateToken(principal, user.getId(), user.getRole().name(), user.getFullName());

        return new AuthResponse(token, user.getId(), user.getEmail(), user.getFullName(), user.getPhone(), user.getRole().name());
    }

    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        User user = userRepository.findByEmail(request.email().trim().toLowerCase())
                .orElseThrow(() -> new ResourceNotFoundException("Account with email " + request.email() + " not found"));

        user.setPassword(passwordEncoder.encode(request.newPassword()));
        userRepository.save(user);
    }
}
