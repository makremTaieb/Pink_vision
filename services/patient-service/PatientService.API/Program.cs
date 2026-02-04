using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using PatientService.Application.Services;
using PatientService.Domain.Interfaces;
using PatientService.Infrastructure.Data;
using PatientService.Infrastructure.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Database Context
builder.Services.AddDbContext<PatientDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// Dependency Injection
builder.Services.AddScoped<IPatientRepository, PatientRepository>();
builder.Services.AddScoped<IPatientService, PatientService.Application.Services.PatientService>();

// Authentication (Validation of Gateway passed JWT)
// Note: In some microservices architectures behind a Gateway, auth might be offloaded.
// However, strictly, validating the token signature again is good practice (Zero Trust), 
// OR simply trusting headers if in a private VPC. 
// Given the requirements "Sécurité : JWT obligatoire", we configure it.
var jwtSettings = builder.Configuration.GetSection("Authentication:JwtBearer");
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = jwtSettings["Authority"]; // If using OIDC discovery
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
// app.UseHttpsRedirection(); // Internal service, HTTPS might be terminated at Gateway or Mesh

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Apply Migrations on Startup (Simplification for Academic Project)
// Apply Migrations on Startup with Retry Logic
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var logger = services.GetRequiredService<ILogger<Program>>();
    var db = services.GetRequiredService<PatientDbContext>();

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
            break; // Success
        }
        catch (Exception ex)
        {
            logger.LogWarning(ex, "Failed to connect/migrate database. Retrying in 2 seconds...");
            if (i == 4)
            {
                logger.LogError(ex, "Critical failure: could not migrate database after 5 attempts.");
                throw; // Rethrow on last attempt to crash the container
            }
            System.Threading.Thread.Sleep(2000);
        }
    }
}

app.Run();
