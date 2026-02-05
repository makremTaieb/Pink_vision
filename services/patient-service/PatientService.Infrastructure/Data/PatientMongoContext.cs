using PatientService.Domain.Entities;
using Microsoft.Extensions.Configuration;
using MongoDB.Driver;

namespace PatientService.Infrastructure.Data;

public class PatientMongoContext
{
    private readonly IMongoDatabase _database;

    public PatientMongoContext(IConfiguration configuration)
    {
        var client = new MongoClient(configuration.GetConnectionString("MongoDb"));
        _database = client.GetDatabase(configuration["DatabaseName"] ?? "PinkVision_Patient");
    }

    public IMongoCollection<Patient> Patients => _database.GetCollection<Patient>("Patients");
}
