using System.Linq;
using MedicalRecordService.Application.DTOs;
using MedicalRecordService.Domain.Entities;

namespace MedicalRecordService.Application.Mappers;

public static class MedicalRecordMapper
{
    public static MedicalRecordDto ToDto(MedicalRecord record)
    {
        if (record == null) return null;

        return new MedicalRecordDto(
            record.Id,
            record.PatientId,
            record.CreatedAt,
            record.Diagnostics.Select(d => new DiagnosticResultDto(d.Id, d.Type, d.Result, d.Date)),
            record.Notes.Select(n => new MedicalNoteDto(n.Id, n.DoctorId, n.Content, n.Date))
        );
    }
}
