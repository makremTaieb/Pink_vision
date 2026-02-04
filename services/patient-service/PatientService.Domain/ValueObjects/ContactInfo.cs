using System;
using System.Collections.Generic;
using System.Text.RegularExpressions;
using PatientService.Domain.Exceptions;

namespace PatientService.Domain.ValueObjects;

public class ContactInfo : IEquatable<ContactInfo>
{
    public string Email { get; }
    public string Mobile { get; }

    // Required for EF Core
    private ContactInfo() { }

    public ContactInfo(string email, string mobile)
    {
        ValidateEmail(email);
        ValidateMobile(mobile);

        Email = email;
        Mobile = mobile;
    }

    private static void ValidateEmail(string email)
    {
        if (string.IsNullOrWhiteSpace(email))
            throw new InvalidPatientDataException("Email is required.");

        // Simple Regex for academic demonstration
        if (!Regex.IsMatch(email, @"^[^@\s]+@[^@\s]+\.[^@\s]+$"))
            throw new InvalidPatientDataException($"Invalid email format: '{email}'.");
    }

    private static void ValidateMobile(string mobile)
    {
        if (string.IsNullOrWhiteSpace(mobile))
            throw new InvalidPatientDataException("Mobile number is required.");
            
        // Example rule: 8 to 15 digits
        if (!Regex.IsMatch(mobile, @"^\+?\d{8,15}$"))
            throw new InvalidPatientDataException($"Invalid mobile number format: '{mobile}'.");
    }

    public override bool Equals(object obj) => Equals(obj as ContactInfo);

    public bool Equals(ContactInfo other) => 
        other != null && Email == other.Email && Mobile == other.Mobile;

    public override int GetHashCode() => HashCode.Combine(Email, Mobile);

    public static bool operator ==(ContactInfo left, ContactInfo right) => 
        EqualityComparer<ContactInfo>.Default.Equals(left, right);

    public static bool operator !=(ContactInfo left, ContactInfo right) => !(left == right);
}
