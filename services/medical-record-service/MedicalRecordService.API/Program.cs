using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using MedicalRecordService.Application.Services;
using MedicalRecordService.Domain.Interfaces;
using MedicalRecordService.Infrastructure.Data;
using MedicalRecordService.Infrastructure.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Database Context
builder.Services.AddDbContext<MedicalRecordDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// Dependency Injection
builder.Services.AddScoped<IMedicalRecordRepository, MedicalRecordRepository>();
builder.Services.AddScoped<IMedicalRecordService, LocalMedicalRecordService>();

// Authentication
var jwtSettings = builder.Configuration.GetSection("Authentication:JwtBearer");
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = jwtSettings["Authority"];
        options.RequireHttpsMetadata = false;
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = jwtSettings["Issuer"],
            ValidateAudience = true,
            ValidAudience = "authenticated",
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings["SecretKey"] ?? "REPLACE_WITH_YOUR_SUPABASE_JWT_SECRET_MIN_32_CHARS"))
        };
    });

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Apply Migrations on Startup with Retry Logic (Reuse form PatientService)
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var logger = services.GetRequiredService<ILogger<Program>>();
    var db = services.GetRequiredService<MedicalRecordDbContext>();

    for (int i = 0; i < 5; i++)
    {
        try
        {
            logger.LogInformation("Attempting to apply database migrations (Attempt {Attempt}/5)...", i + 1);
            if (db.Database.GetPendingMigrations().Any())
            {
                db.Database.Migrate();
                logger.LogInformation("Database migrated successfully.");
            }
            else
            {
                logger.LogInformation("Database is already up to date.");
            }
            break; 
        }
        catch (Exception ex)
        {
            logger.LogWarning(ex, "Failed to connect/migrate database. Retrying in 2 seconds...");
            if (i == 4)
            {
                logger.LogError(ex, "Critical failure: could not migrate database after 5 attempts.");
                throw; 
            }
            System.Threading.Thread.Sleep(2000);
        }
    }
}

app.Run();
