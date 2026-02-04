using System;
using System.Collections.Generic;
using System.Linq;
using MedicalRecordService.Domain.Exceptions;

namespace MedicalRecordService.Domain.Entities;

public class MedicalRecord
{
    public Guid Id { get; private set; }
    public Guid PatientId { get; private set; } // External reference to Patient Service
    public DateTime CreatedAt { get; private set; }

    private readonly List<DiagnosticResult> _diagnostics = new();
    public IReadOnlyCollection<DiagnosticResult> Diagnostics => _diagnostics.AsReadOnly();

    private readonly List<MedicalNote> _notes = new();
    public IReadOnlyCollection<MedicalNote> Notes => _notes.AsReadOnly();

    // EF Core Constructor
    private MedicalRecord() { }

    public MedicalRecord(Guid patientId)
    {
        if (patientId == Guid.Empty)
            throw new InvalidMedicalRecordException("Patient ID is required.");
            
        Id = Guid.NewGuid();
        PatientId = patientId;
        CreatedAt = DateTime.UtcNow;
    }

    public void AddDiagnostic(DiagnosticResult result)
    {
        if (result == null)
            throw new InvalidMedicalRecordException("Diagnostic result cannot be null.");
        _diagnostics.Add(result);
    }

    public void AddNote(MedicalNote note)
    {
        if (note == null)
            throw new InvalidMedicalRecordException("Medical note cannot be null.");
        _notes.Add(note);
    }
}
