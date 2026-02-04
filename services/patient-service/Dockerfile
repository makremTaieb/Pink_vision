# Build Stage
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY ["PatientService.API/PatientService.API.csproj", "PatientService.API/"]
COPY ["PatientService.Application/PatientService.Application.csproj", "PatientService.Application/"]
COPY ["PatientService.Domain/PatientService.Domain.csproj", "PatientService.Domain/"]
COPY ["PatientService.Infrastructure/PatientService.Infrastructure.csproj", "PatientService.Infrastructure/"]
RUN dotnet restore "PatientService.API/PatientService.API.csproj"
COPY . .
WORKDIR "/src/PatientService.API"
RUN dotnet build "PatientService.API.csproj" -c Release -o /app/build

# Publish Stage
FROM build AS publish
RUN dotnet publish "PatientService.API.csproj" -c Release -o /app/publish

# Runtime Stage
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "PatientService.API.dll"]
