using System;
using System.Threading.Tasks;
using MedicalRecordService.Domain.Entities;

namespace MedicalRecordService.Domain.Interfaces;

public interface IMedicalRecordRepository
{
    Task<MedicalRecord> GetByIdAsync(Guid id);
    Task<MedicalRecord> GetByPatientIdAsync(Guid patientId);
    Task AddAsync(MedicalRecord record);
    Task UpdateAsync(MedicalRecord record);
}
