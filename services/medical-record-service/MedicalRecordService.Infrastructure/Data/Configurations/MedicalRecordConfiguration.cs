using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MedicalRecordService.Domain.Entities;

namespace MedicalRecordService.Infrastructure.Data.Configurations;

public class MedicalRecordConfiguration : IEntityTypeConfiguration<MedicalRecord>
{
    public void Configure(EntityTypeBuilder<MedicalRecord> builder)
    {
        // Table Name (snake_case)
        builder.ToTable("medical_records");

        // Primary Key
        builder.HasKey(m => m.Id);
        builder.Property(m => m.Id).HasColumnName("id");

        // Properties
        builder.Property(m => m.PatientId)
            .IsRequired()
            .HasColumnName("patient_id");

        builder.Property(m => m.CreatedAt)
            .IsRequired()
            .HasColumnName("created_at");

        // Diagnostics Collection (Owned Entity / Table split)
        // For simplicity in this demo, let's map them as related tables (HasMany)
        // ideally owned, but ownership of collections has limitations in EF Core depending on needs.
        // Let's use standard One-to-Many relation but managed entirely by Aggregate Root.
        builder.OwnsMany(m => m.Diagnostics, a =>
        {
            a.ToTable("diagnostic_results");
            a.WithOwner().HasForeignKey("MedicalRecordId");
            a.HasKey("Id");
            a.Property("Id").HasColumnName("id");
            a.Property("MedicalRecordId").HasColumnName("medical_record_id");
            a.Property(d => d.Type).IsRequired().HasColumnName("type");
            a.Property(d => d.Result).IsRequired().HasColumnName("result");
            a.Property(d => d.Date).IsRequired().HasColumnName("date");
        });

        // Notes Collection (Owned Entity / Table split)
        builder.OwnsMany(m => m.Notes, n =>
        {
            n.ToTable("medical_notes");
            n.WithOwner().HasForeignKey("MedicalRecordId");
            n.HasKey("Id");
            n.Property("Id").HasColumnName("id");
            n.Property("MedicalRecordId").HasColumnName("medical_record_id");
            n.Property(d => d.DoctorId).IsRequired().HasColumnName("doctor_id");
            n.Property(d => d.Content).IsRequired().HasColumnName("content");
            n.Property(d => d.Date).IsRequired().HasColumnName("date");
        });
    }
}
