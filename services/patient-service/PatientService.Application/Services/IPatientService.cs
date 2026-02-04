using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using PatientService.Application.DTOs;

namespace PatientService.Application.Services;

public interface IPatientService
{
    Task<PatientDto> CreatePatientAsync(CreatePatientDto dto);
    Task<PatientDto> GetPatientByIdAsync(Guid id);
    Task<IEnumerable<PatientDto>> GetAllPatientsAsync();
}
