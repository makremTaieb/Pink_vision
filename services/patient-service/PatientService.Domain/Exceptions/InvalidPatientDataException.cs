using System;

namespace PatientService.Domain.Exceptions;

public class InvalidPatientDataException : DomainException
{
    public InvalidPatientDataException(string message) : base(message)
    {
    }
}
