using System;
using System.Threading.Tasks;
using MedicalRecordService.Application.DTOs;
using MedicalRecordService.Application.Mappers;
using MedicalRecordService.Domain.Entities;
using MedicalRecordService.Domain.Exceptions;
using MedicalRecordService.Domain.Interfaces;

namespace MedicalRecordService.Application.Services;

public interface IMedicalRecordService
{
    Task<MedicalRecordDto> CreateMedicalRecordAsync(CreateMedicalRecordDto dto);
    Task<MedicalRecordDto> AddDiagnosticAsync(Guid id, AddDiagnosticDto dto);
    Task<MedicalRecordDto> AddNoteAsync(Guid id, AddMedicalNoteDto dto);
    Task<MedicalRecordDto> GetByPatientIdAsync(Guid patientId);
    Task<MedicalRecordDto> GetByIdAsync(Guid id);
}

public class LocalMedicalRecordService : IMedicalRecordService
{
    private readonly IMedicalRecordRepository _repository;

    public LocalMedicalRecordService(IMedicalRecordRepository repository)
    {
        _repository = repository;
    }

    public async Task<MedicalRecordDto> CreateMedicalRecordAsync(CreateMedicalRecordDto dto)
    {
        var existing = await _repository.GetByPatientIdAsync(dto.PatientId);
        if (existing != null)
            throw new InvalidMedicalRecordException($"Medical record for patient {dto.PatientId} already exists.");

        var record = new MedicalRecord(dto.PatientId);
        await _repository.AddAsync(record);
        return MedicalRecordMapper.ToDto(record);
    }

    public async Task<MedicalRecordDto> AddDiagnosticAsync(Guid id, AddDiagnosticDto dto)
    {
        var record = await _repository.GetByIdAsync(id);
        if (record == null)
            throw new InvalidMedicalRecordException($"Medical record {id} not found.");

        var diagnostic = new DiagnosticResult(dto.Type, dto.Result);
        record.AddDiagnostic(diagnostic);
        await _repository.UpdateAsync(record);
        return MedicalRecordMapper.ToDto(record);
    }

    public async Task<MedicalRecordDto> AddNoteAsync(Guid id, AddMedicalNoteDto dto)
    {
        var record = await _repository.GetByIdAsync(id);
        if (record == null)
            throw new InvalidMedicalRecordException($"Medical record {id} not found.");

        var note = new MedicalNote(dto.DoctorId, dto.Content);
        record.AddNote(note);
        await _repository.UpdateAsync(record);
        return MedicalRecordMapper.ToDto(record);
    }

    public async Task<MedicalRecordDto> GetByPatientIdAsync(Guid patientId)
    {
        var record = await _repository.GetByPatientIdAsync(patientId);
        return MedicalRecordMapper.ToDto(record);
    }

    public async Task<MedicalRecordDto> GetByIdAsync(Guid id)
    {
        var record = await _repository.GetByIdAsync(id);
        return MedicalRecordMapper.ToDto(record);
    }
}
