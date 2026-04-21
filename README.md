# SaaS Task Management Platform (MERN)

A full-stack, scalable SaaS-style productivity platform prioritizing a modern, premium aesthetic. Designed for comprehensive task management and engineered with Docker for robust containerized deployment.

## Features Let’s Dive In
- **Interactive Drag-and-Drop Workflow:** Full Kanban board experience using `hello-pangea/dnd`.
- **RBAC (Role Based Access Control):** Admin users have global oversight, while Standard users manage personal dashboards.
- **Micro-Animations & Premium UI:** Built from scratch with polished, glassmorphism aesthetics highlighting high-quality UX.
- **RESTful API Native Monorepo:** Structured using Node.js/Express following modular monolithic principles.
- **Complete Dockerization:** Single command startup with Frontend, Backend, and MongoDB encapsulated networks.

## Tech Stack
- Frontend: React (Vite), Axios, Lucide-React, custom vanilla CSS styling
- Backend: Node.js, Express.js, JWT, BcryptJS
- Database: MongoDB via Mongoose
- Orchestration: Docker Compose

## Getting Started

Make sure you have Docker and Docker Compose installed.

1. **Clone the repository.**
2. **Build and Run:**
   ```bash
   docker-compose up --build
   ```
3. **Open the platform:**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

## Default Admin Credentials
You can register new users easily, but if an admin user logic needs to be seeded:
- Register an account normally. Connect via a DB client temporarily to update their role to `admin`.

Alternatively, just use the application as a standard User to generate personal boards!
