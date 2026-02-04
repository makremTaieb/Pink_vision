using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Yarp.ReverseProxy.Transforms;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// 1. Configure YARP
builder.Services.AddReverseProxy()
    .LoadFromConfig(builder.Configuration.GetSection("ReverseProxy"))
    .AddTransforms(builderContext =>
    {
        // Custom Transform to propagate User Context
        builderContext.AddRequestTransform(transformContext =>
        {
            var user = transformContext.HttpContext.User;
            if (user.Identity?.IsAuthenticated == true)
            {
                var userId = user.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value 
                             ?? user.FindFirst("sub")?.Value;
                
                var role = user.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value 
                           ?? user.FindFirst("role")?.Value;

                if (!string.IsNullOrEmpty(userId))
                {
                    transformContext.ProxyRequest.Headers.Add("X-User-Id", userId);
                }
                
                if (!string.IsNullOrEmpty(role))
                {
                    transformContext.ProxyRequest.Headers.Add("X-User-Role", role);
                }
            }
            return ValueTask.CompletedTask;
        });
    });

// 2. Configure Authentication (JWT)
var config = builder.Configuration;
var jwtSettings = config.GetSection("Authentication:Schemes:Bearer");
var secretKey = jwtSettings["SigningKeys:0:Value"];

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwtSettings["ValidIssuer"],
            ValidAudience = jwtSettings["ValidAudience"],
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey ?? "REPLACE_WITH_YOUR_Secret_MUST_BE_MIN_32_CHAR_LONG!"))
        };
    });

// 3. Configure Authorization Policies
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("Authenticated", policy => policy.RequireAuthenticatedUser());
    options.AddPolicy("MedicalStaff", policy => policy.RequireRole("Doctor", "Admin"));
});

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Map YARP Reverse Proxy
app.MapReverseProxy();

app.Run();
