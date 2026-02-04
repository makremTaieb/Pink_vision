using System;
using System.Collections.Generic;

namespace MedicalRecordService.Application.DTOs;

public record CreateMedicalRecordDto(Guid PatientId);

public record AddDiagnosticDto(string Type, string Result);

public record AddMedicalNoteDto(string DoctorId, string Content);

public record DiagnosticResultDto(Guid Id, string Type, string Result, DateTime Date);

public record MedicalNoteDto(Guid Id, string DoctorId, string Content, DateTime Date);

public record MedicalRecordDto(
    Guid Id,
    Guid PatientId,
    DateTime CreatedAt,
    IEnumerable<DiagnosticResultDto> Diagnostics,
    IEnumerable<MedicalNoteDto> Notes
);
