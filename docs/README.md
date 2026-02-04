# e-Health Platform

## Overview
This is a modern e-Health platform designed as a distributed microservices system. It facilitates the management of patient data, medical records, and diagnostic results (including future AI integration).

The project is built using:
- **Frontend**: React + TypeScript (Vite)
- **Backend**: ASP.NET Core (.NET 8/9) Microservices
- **Gateway**: YARP (Yet Another Reverse Proxy)
- **Database**: PostgreSQL (Database per Service)
- **Infrastructure**: Docker & Docker Compose

## Architecture

The system follows a **Domain-Driven Design (DDD)** approach with strict separation of concerns.

```mermaid
graph TD
    Client[React Frontend] --> Gateway[API Gateway (YARP)]
    
    subgraph Microservices
        Gateway --> PatientService[Patient Service]
        Gateway --> MedicalRecordService[Medical Record Service]
        Gateway --> AIService[AI Service (Planned)]
    end

    PatientService --> PatientDB[(Patient DB)]
    MedicalRecordService --> MedicalRecordDB[(Medical Record DB)]
```

### Services Status

| Service | Technology | Status | Port (Docker) |
|---------|------------|--------|---------------|
| **Frontend** | React, TypeScript | ✅ Implemented | 5173 |
| **API Gateway** | .NET 9, YARP | ✅ Implemented | 5001 |
| **Patient Service** | .NET 9, DDD | ✅ Implemented | 5004 |
| **Medical Record Service** | .NET 9, DDD | ✅ Implemented | 5002 |
| **AI Service** | Python/FastAPI | ⏳ Planned | - |

## Getting Started

### Prerequisites
- Docker & Docker Compose
- .NET 8/9 SDK (for local dev)
- Node.js & npm (for frontend)

### Running with Docker
To start the entire backend infrastructure:

1. **Patient Service**:
   ```bash
   cd services/patient-service
   docker-compose up -d --build
   ```
   *Health Check*: `http://localhost:5004/health` (via Gateway: `http://localhost:5001/api/patients/health`)

2. **Medical Record Service**:
   ```bash
   cd services/medical-record-service
   docker-compose up -d --build
   ```
   *Health Check*: `http://localhost:5002/health`

3. **API Gateway**:
   ```bash
   cd api-gateway
   dotnet run
   ```
   *Base URL*: `http://localhost:5001`

### Running Frontend
```bash
cd frontend/react-app
npm install
npm run dev
```
*URL*: `http://localhost:5173`

## Project Structure

```
e-health-platform/
├── api-gateway/            # YARP Gateway
├── frontend/               # React Application
├── services/
│   ├── patient-service/    # Patient Microservice (DDD)
│   └── medical-record-service/ # Medical Record Microservice (DDD)
├── docs/                   # Documentation
└── infra/                  # Shared Infrastructure (if any)
```

## Features
- **Role-Based Access Control (RBAC)**: Admin, Doctor, Patient.
- **Secure Authentication**: JWT Bearer tokens.
- **Fail-Fast Validation**: Domain entities enforce strict business rules.
- **Resilience**: Retry policies for database connections on startup.
