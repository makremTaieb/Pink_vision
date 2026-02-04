using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using PatientService.Domain.Entities;

namespace PatientService.Infrastructure.Data.Configurations;

public class PatientConfiguration : IEntityTypeConfiguration<Patient>
{
    public void Configure(EntityTypeBuilder<Patient> builder)
    {
        // Table Name
        builder.ToTable("Patients");

        // Primary Key
        builder.HasKey(p => p.Id);

        // Properties Configuration
        builder.Property(p => p.FirstName)
            .IsRequired()
            .HasMaxLength(100)
            .HasColumnName("first_name");

        builder.Property(p => p.LastName)
            .IsRequired()
            .HasMaxLength(100)
            .HasColumnName("last_name");

        builder.Property(p => p.DateOfBirth)
            .IsRequired()
            .HasColumnName("date_of_birth");

        builder.Property(p => p.Gender)
            .IsRequired()
            .HasMaxLength(20)
            .HasColumnName("gender");

        builder.Property(p => p.UserId)
            .IsRequired()
            .HasMaxLength(50) 
            .HasColumnName("user_id"); // Foreign Key placeholder for Auth Service

        // Value Object Mapping (Owned Entity)
        builder.OwnsOne(p => p.ContactInfo, ci =>
        {
            ci.Property(c => c.Email)
                .IsRequired()
                .HasMaxLength(150)
                .HasColumnName("email");

            ci.Property(c => c.Mobile)
                .IsRequired()
                .HasMaxLength(20)
                .HasColumnName("mobile");
        });
    }
}
