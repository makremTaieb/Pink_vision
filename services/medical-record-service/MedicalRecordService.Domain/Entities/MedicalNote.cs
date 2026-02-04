using System;
using MedicalRecordService.Domain.Exceptions;

namespace MedicalRecordService.Domain.Entities;

public class MedicalNote
{
    public Guid Id { get; private set; }
    public string DoctorId { get; private set; }
    public string Content { get; private set; }
    public DateTime Date { get; private set; }

    // EF Core Constructor
    private MedicalNote() { }

    public MedicalNote(string doctorId, string content)
    {
        Id = Guid.NewGuid();
        SetDoctorId(doctorId);
        SetContent(content);
        Date = DateTime.UtcNow;
    }

    private void SetDoctorId(string doctorId)
    {
        if (string.IsNullOrWhiteSpace(doctorId))
            throw new InvalidMedicalRecordException("Doctor ID is required.");
        DoctorId = doctorId;
    }

    private void SetContent(string content)
    {
        if (string.IsNullOrWhiteSpace(content))
            throw new InvalidMedicalRecordException("Note content is required.");
        Content = content;
    }
}
