using System;

namespace MedicalRecordService.Domain.Exceptions;

public abstract class DomainException : Exception
{
    protected DomainException(string message) : base(message)
    {
    }
}

public class InvalidMedicalRecordException : DomainException
{
    public InvalidMedicalRecordException(string message) : base(message)
    {
    }
}
