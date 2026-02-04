using System;

namespace PatientService.Application.DTOs;

// Immutable DTO for creating a patient
public record CreatePatientDto(
    string FirstName,
    string LastName,
    DateTime DateOfBirth,
    string Gender,
    string Email,
    string Mobile,
    string UserId
);

// Immutable DTO for reading patient details
public record PatientDto(
    Guid Id,
    string FirstName,
    string LastName,
    DateTime DateOfBirth,
    string Gender,
    string Email,
    string Mobile,
    string UserId
);
