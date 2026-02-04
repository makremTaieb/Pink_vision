using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using PatientService.Application.DTOs;
using PatientService.Application.Mappers;
using PatientService.Domain.Entities;
using PatientService.Domain.Interfaces;

namespace PatientService.Application.Services;

public class PatientService : IPatientService
{
    private readonly IPatientRepository _repository;

    public PatientService(IPatientRepository repository)
    {
        _repository = repository;
    }

    public async Task<PatientDto> CreatePatientAsync(CreatePatientDto dto)
    {
        var patient = PatientMapper.ToDomain(dto);
        await _repository.AddAsync(patient);
        return PatientMapper.ToDto(patient);
    }

    public async Task<PatientDto> GetPatientByIdAsync(Guid id)
    {
        var patient = await _repository.GetByIdAsync(id);
        return PatientMapper.ToDto(patient);
    }

    public async Task<IEnumerable<PatientDto>> GetAllPatientsAsync()
    {
        var patients = await _repository.GetAllAsync();
        return patients.Select(PatientMapper.ToDto);
    }
}
