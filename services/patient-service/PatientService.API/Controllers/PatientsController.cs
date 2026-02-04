using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PatientService.Application.DTOs;
using PatientService.Application.Services;

namespace PatientService.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize] // All endpoints require JWT by default
public class PatientsController : ControllerBase
{
    private readonly IPatientService _service;

    public PatientsController(IPatientService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreatePatientDto dto)
    {
        // In a real scenario, we might extract UserId from claims if not provided in DTO
        // var userId = User.FindFirst("sub")?.Value;
        
        var result = await _service.CreatePatientAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _service.GetPatientByIdAsync(id);
        if (result == null) return NotFound();
        
        // Security check: Ensure user can only access their own record, or is a Doctor/Admin
        // var userId = User.FindFirst("sub")?.Value;
        // if (result.UserId != userId && !User.IsInRole("Doctor") && !User.IsInRole("Admin")) 
        //    return Forbid();

        return Ok(result);
    }

    [HttpGet]
    [Authorize(Roles = "Doctor,Admin")] // Protected endpoint
    public async Task<IActionResult> GetAll()
    {
        var result = await _service.GetAllPatientsAsync();
        return Ok(result);
    }
}
