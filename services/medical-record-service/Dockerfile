# Build Stage
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY ["MedicalRecordService.API/MedicalRecordService.API.csproj", "MedicalRecordService.API/"]
COPY ["MedicalRecordService.Application/MedicalRecordService.Application.csproj", "MedicalRecordService.Application/"]
COPY ["MedicalRecordService.Domain/MedicalRecordService.Domain.csproj", "MedicalRecordService.Domain/"]
COPY ["MedicalRecordService.Infrastructure/MedicalRecordService.Infrastructure.csproj", "MedicalRecordService.Infrastructure/"]
RUN dotnet restore "MedicalRecordService.API/MedicalRecordService.API.csproj"
COPY . .
WORKDIR "/src/MedicalRecordService.API"
RUN dotnet build "MedicalRecordService.API.csproj" -c Release -o /app/build

# Publish Stage
FROM build AS publish
RUN dotnet publish "MedicalRecordService.API.csproj" -c Release -o /app/publish

# Runtime Stage
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "MedicalRecordService.API.dll"]
