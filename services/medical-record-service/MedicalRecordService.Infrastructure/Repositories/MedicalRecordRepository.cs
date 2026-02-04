using System;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using MedicalRecordService.Domain.Entities;
using MedicalRecordService.Domain.Interfaces;
using MedicalRecordService.Infrastructure.Data;

namespace MedicalRecordService.Infrastructure.Repositories;

public class MedicalRecordRepository : IMedicalRecordRepository
{
    private readonly MedicalRecordDbContext _context;

    public MedicalRecordRepository(MedicalRecordDbContext context)
    {
        _context = context;
    }

    public async Task<MedicalRecord> GetByIdAsync(Guid id)
    {
        return await _context.MedicalRecords
            .Include(m => m.Diagnostics)
            .Include(m => m.Notes)
            .FirstOrDefaultAsync(m => m.Id == id);
    }

    public async Task<MedicalRecord> GetByPatientIdAsync(Guid patientId)
    {
        return await _context.MedicalRecords
            .Include(m => m.Diagnostics)
            .Include(m => m.Notes)
            .FirstOrDefaultAsync(m => m.PatientId == patientId);
    }

    public async Task AddAsync(MedicalRecord record)
    {
        await _context.MedicalRecords.AddAsync(record);
        await _context.SaveChangesAsync();
    }

    public async Task UpdateAsync(MedicalRecord record)
    {
        _context.MedicalRecords.Update(record);
        await _context.SaveChangesAsync();
    }
}
