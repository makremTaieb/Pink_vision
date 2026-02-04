using Microsoft.EntityFrameworkCore;
using MedicalRecordService.Domain.Entities;

namespace MedicalRecordService.Infrastructure.Data;

public class MedicalRecordDbContext : DbContext
{
    public MedicalRecordDbContext(DbContextOptions<MedicalRecordDbContext> options) : base(options)
    {
    }

    public DbSet<MedicalRecord> MedicalRecords { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        
        // Apply configurations from assembly (snake_case and others)
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(MedicalRecordDbContext).Assembly);
    }
}
