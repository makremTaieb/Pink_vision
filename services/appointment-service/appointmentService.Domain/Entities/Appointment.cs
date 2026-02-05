using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace appointmentService.Domain.Entities;

public class Appointment
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    public string PatientId { get; set; } = string.Empty;
    public string DoctorId { get; set; } = string.Empty;
    public DateTime DateTime { get; set; }
    public string Status { get; set; } = "Scheduled"; // Scheduled, Completed, Cancelled
    public string Reason { get; set; } = string.Empty;
    public string Notes { get; set; } = string.Empty;
}
