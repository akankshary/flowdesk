# FlowDesk

A full-stack enterprise task and workflow management application built with Next.js, Spring Boot, and PostgreSQL.

## Tech Stack

**Frontend:** Next.js 14, TypeScript, Tailwind CSS

**Backend:** Spring Boot 3, Spring Security, JWT Authentication, Spring Data JPA

**Database:** PostgreSQL

**Infrastructure:** Docker, Docker Compose

## Features

- JWT-based authentication with role management (Admin/User)
- Create, assign, update, and delete tasks
- Task status workflow: To Do, In Progress, Done
- Role-based views: Admins see all tasks, Users see their own
- Secure REST API with Spring Security
- Containerized with Docker Compose
- MVC architecture with clean separation of concerns

## Architecture
flowdesk/
├── frontend/          # Next.js + TypeScript + Tailwind
├── backend/           # Spring Boot REST API
│   ├── controller/    # REST endpoints
│   ├── service/       # Business logic
│   ├── repository/    # Data access layer
│   ├── model/         # JPA entities
│   ├── security/      # JWT + Spring Security config
│   └── dto/           # Data transfer objects
├── docker-compose.yml
└── README.md

## Running Locally

**Prerequisites:** Docker Desktop

```bash
git clone https://github.com/akankshary/flowdesk.git
cd flowdesk
docker-compose up --build
```

Then open [http://localhost:3000](http://localhost:3000)

The backend API runs on port 8080 and the frontend on port 3000.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login and receive JWT |
| GET | /api/tasks | Get tasks for current user |
| POST | /api/tasks | Create a new task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Future Improvements

- GitHub Actions CI/CD pipeline for automated testing and deployment
- Deploy to AWS EC2 with RDS PostgreSQL
- Kafka event streaming for real-time task notifications
- Unit and integration tests with JUnit and Jest
