using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MedicalRecordService.Application.DTOs;
using MedicalRecordService.Application.Services;
using MedicalRecordService.Domain.Exceptions;

namespace MedicalRecordService.API.Controllers;

[ApiController]
[Route("api/medical-records")]
[Authorize] // Bearer token validated by Gateway, but double-checked here
public class MedicalRecordsController : ControllerBase
{
    private readonly IMedicalRecordService _service;

    public MedicalRecordsController(IMedicalRecordService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<IActionResult> CreateMedicalRecord([FromBody] CreateMedicalRecordDto dto)
    {
        try
        {
            var result = await _service.CreateMedicalRecordAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }
        catch (InvalidMedicalRecordException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _service.GetByIdAsync(id);
        if (result == null) return NotFound();
        return Ok(result);
    }

    [HttpGet("patient/{patientId}")]
    public async Task<IActionResult> GetByPatientId(Guid patientId)
    {
        var result = await _service.GetByPatientIdAsync(patientId);
        if (result == null) return NotFound();
        return Ok(result);
    }

    [HttpPost("{id}/diagnostics")]
    public async Task<IActionResult> AddDiagnostic(Guid id, [FromBody] AddDiagnosticDto dto)
    {
        try
        {
            var result = await _service.AddDiagnosticAsync(id, dto);
            return Ok(result);
        }
        catch (InvalidMedicalRecordException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }

    [HttpPost("{id}/notes")]
    public async Task<IActionResult> AddNote(Guid id, [FromBody] AddMedicalNoteDto dto)
    {
        try
        {
            var result = await _service.AddNoteAsync(id, dto);
            return Ok(result);
        }
        catch (InvalidMedicalRecordException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }
}
