using System;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using PatientService.Domain.Exceptions;
using PatientService.Domain.ValueObjects;

namespace PatientService.Domain.Entities;

public class Patient
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; private set; } = string.Empty;
    public string FirstName { get; private set; } = string.Empty;
    public string LastName { get; private set; } = string.Empty;
    public DateTime DateOfBirth { get; private set; }
    public string Gender { get; private set; } = string.Empty;
    public ContactInfo ContactInfo { get; private set; } = null!;
    public string UserId { get; private set; } = string.Empty; // Reference to Auth User (Identity)

    // Constructor for EF Core
    private Patient() { }

    public Patient(string firstName, string lastName, DateTime dateOfBirth, string gender, ContactInfo contactInfo, string userId)
    {
        Id = Guid.NewGuid();
        SetFirstName(firstName);
        SetLastName(lastName);
        SetDateOfBirth(dateOfBirth);
        SetGender(gender);
        SetUserId(userId);
        UpdateContactInfo(contactInfo);
    }

    // Domain Behaviors with Validation

    private void SetFirstName(string firstName)
    {
        if (string.IsNullOrWhiteSpace(firstName))
            throw new InvalidPatientDataException("First name is required.");
        if (firstName.Length > 100)
            throw new InvalidPatientDataException("First name is too long.");
        FirstName = firstName;
    }

    private void SetLastName(string lastName)
    {
        if (string.IsNullOrWhiteSpace(lastName))
            throw new InvalidPatientDataException("Last name is required.");
        if (lastName.Length > 100)
            throw new InvalidPatientDataException("Last name is too long.");
        LastName = lastName;
    }

    private void SetDateOfBirth(DateTime dateOfBirth)
    {
        if (dateOfBirth > DateTime.UtcNow)
            throw new InvalidPatientDataException("Date of birth cannot be in the future.");

        var age = DateTime.UtcNow.Year - dateOfBirth.Year;
        if (dateOfBirth.Date > DateTime.UtcNow.AddYears(-age)) age--;

        if (age < 18)
            throw new InvalidPatientDataException("Patient must be at least 18 years old.");

        DateOfBirth = dateOfBirth;
    }

    private void SetGender(string gender)
    {
        if (string.IsNullOrWhiteSpace(gender))
            throw new InvalidPatientDataException("Gender is required.");
            
        // Basic normalization or validation
        var validGenders = new[] { "Male", "Female", "Other" };
        if (Array.IndexOf(validGenders, gender) == -1)
             throw new InvalidPatientDataException($"Invalid gender: '{gender}'. Allowed values: Male, Female, Other.");

        Gender = gender;
    }

    private void SetUserId(string userId)
    {
        if (string.IsNullOrWhiteSpace(userId))
            throw new InvalidPatientDataException("User ID is required.");
        UserId = userId;
    }

    public void UpdateContactInfo(ContactInfo contactInfo)
    {
        ContactInfo = contactInfo ?? throw new InvalidPatientDataException("Contact info cannot be null.");
    }
}
