using System;
using MedicalRecordService.Domain.Exceptions;

namespace MedicalRecordService.Domain.Entities;

public class DiagnosticResult
{
    public Guid Id { get; private set; }
    public string Type { get; private set; } // e.g., "AI Analysis", "Lab Test"
    public string Result { get; private set; } // e.g., "Benign", "Malignant"
    public DateTime Date { get; private set; }

    // EF Core Constructor
    private DiagnosticResult() { }

    public DiagnosticResult(string type, string result)
    {
        Id = Guid.NewGuid();
        SetType(type);
        SetResult(result);
        Date = DateTime.UtcNow;
    }

    private void SetType(string type)
    {
        if (string.IsNullOrWhiteSpace(type))
            throw new InvalidMedicalRecordException("Diagnostic type is required.");
        Type = type;
    }

    private void SetResult(string result)
    {
        if (string.IsNullOrWhiteSpace(result))
            throw new InvalidMedicalRecordException("Diagnostic result is required.");
        Result = result;
    }
}
