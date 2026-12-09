# ResolveIT

ResolveIT is a full-stack IT service desk and incident management application designed to help organisations report, assign, track and resolve IT support tickets through a centralised platform.

## Features

- Service desk dashboard with live ticket statistics
- Create, view, update and delete support tickets
- Incident categorisation and priority management
- Technician assignment through a predefined dropdown
- Ticket lifecycle management
- Search and filter tickets by status and priority
- Responsive user interface
- Persistent data storage using SQL Server

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | Angular 19, TypeScript, HTML, SCSS |
| Backend | ASP.NET Core Web API, C# |
| Database | Microsoft SQL Server |
| ORM | Entity Framework Core |
| API Documentation | Swagger |
| Version Control | Git and GitHub |

## Architecture

Angular Frontend -> REST API -> Entity Framework Core -> SQL Server

The application follows a client-server architecture, separating the presentation layer, API and database.

## Ticket Lifecycle

Open -> In Progress -> Resolved -> Closed

## Incident Categories

- Hardware
- Software
- Network
- Security
- Access Management
- Other

## Project Structure

    ResolveIT/
    |-- ResolveIT.API/
    |   |-- Controllers/
    |   |-- Models/
    |   |-- Data/
    |   |-- Migrations/
    |   |-- Program.cs
    |
    |-- resolveit-client/
    |   |-- src/
    |   |   |-- app/
    |   |   |-- styles.scss
    |
    |-- README.md

## Getting Started

### Prerequisites

- .NET 9 SDK
- Node.js
- Angular CLI 19
- Microsoft SQL Server
- Entity Framework Core CLI

### Backend Setup

Configure the SQL Server connection string in appsettings.json.

    cd ResolveIT.API
    dotnet restore
    dotnet ef database update
    dotnet run --launch-profile https

Swagger documentation:

https://localhost:7119/swagger

### Frontend Setup

Open a separate terminal:

    cd resolveit-client
    npm install
    ng serve

Navigate to:

http://localhost:4200

## Future Enhancements

- User authentication and role-based authorisation
- Database-managed technicians
- Server-side technician assignment validation
- SLA tracking and escalation
- Email notifications
- Incident analytics and reporting
- Automated testing

## Project Status

Functional portfolio MVP for local development and demonstration.

## Author

Mandisa Lunga Mthimunye

GitHub: https://github.com/Lunga-21
