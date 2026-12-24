package com.teapass.dto;

import com.teapass.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthDtos {

    public record LoginRequest(
            @NotBlank(message = "Email is required")
            @Email(message = "Must be a valid email address")
            String email,

            @NotBlank(message = "Password is required")
            String password
    ) {}

    public record RegisterRequest(
            @NotBlank(message = "Full name is required")
            @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
            String fullName,

            @NotBlank(message = "Email is required")
            @Email(message = "Must be a valid email address")
            String email,

            @NotBlank(message = "Password is required")
            @Size(min = 6, message = "Password must be at least 6 characters")
            String password,

            String phone,

            Role role
    ) {}

    public record AuthResponse(
            String token,
            String tokenType,
            Long id,
            String email,
            String fullName,
            String phone,
            String role
    ) {
        public AuthResponse(String token, Long id, String email, String fullName, String phone, String role) {
            this(token, "Bearer", id, email, fullName, phone, role);
        }
    }

    public record ForgotPasswordRequest(
            @NotBlank(message = "Email is required")
            @Email(message = "Must be a valid email address")
            String email
    ) {}

    public record ResetPasswordRequest(
            @NotBlank(message = "Email is required")
            String email,

            @NotBlank(message = "New password is required")
            @Size(min = 6, message = "Password must be at least 6 characters")
            String newPassword
    ) {}
}
