using System;
using PatientService.Application.DTOs;
using PatientService.Domain.Entities;
using PatientService.Domain.ValueObjects;

namespace PatientService.Application.Mappers;

public static class PatientMapper
{
    // Domain -> DTO
    public static PatientDto ToDto(Patient patient)
    {
        if (patient == null) return null;

        return new PatientDto(
            patient.Id,
            patient.FirstName,
            patient.LastName,
            patient.DateOfBirth,
            patient.Gender,
            patient.ContactInfo.Email,
            patient.ContactInfo.Mobile,
            patient.UserId
        );
    }

    // DTO -> Domain
    public static Patient ToDomain(CreatePatientDto dto)
    {
        if (dto == null) throw new ArgumentNullException(nameof(dto));

        var contactInfo = new ContactInfo(dto.Email, dto.Mobile);
        
        return new Patient(
            dto.FirstName,
            dto.LastName,
            dto.DateOfBirth,
            dto.Gender,
            contactInfo,
            dto.UserId
        );
    }
}
