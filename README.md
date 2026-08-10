# Enterprise Ticketing System

An enterprise-grade monorepo ticketing and workflow management platform featuring automated OCR document verification, multi-role approval chains, real-time analytics, and asynchronous message broker processing.

## 🚀 Architecture Overview

This monorepo is managed with [Turborepo](https://turbo.build/) and structured into distinct microservices and shared packages:

```text
├── apps/
│   ├── web/          # Next.js 16 (React 19, Tailwind CSS, Radix UI) Frontend
│   ├── api/          # NestJS (Node.js/TypeScript) REST API Gateway
│   ├── worker/       # NestJS Microservice Worker for async background tasks
│   └── ocr-service/  # Python microservice (EasyOCR + Pillow) for medical/document OCR
├── packages/
│   └── database/     # Prisma ORM schema, migrations, and seed data (PostgreSQL)
└── docker-compose.yml # Infrastructure orchestration (RabbitMQ + PostgreSQL)
```

## ✨ Key Features

- **Role-Based Access Control (RBAC):** Multi-tier permissions (`EMPLOYEE`, `MANAGER`, `HR`, `DEPARTMENT_OWNER`, `HIGHER_AUTHORITY`, `ADMIN`).
- **Dynamic Workflow Engine:** Configurable approval chains per ticket type with audit trails.
- **Automated Medical OCR:** Python microservice using EasyOCR & keyword heuristics to auto-verify attachments.
- **Asynchronous Task Processing:** Message broker queues built on RabbitMQ (`amqplib` & `pika`).
- **Modern Dashboard & Analytics:** Real-time metrics visualization with Recharts & Framer Motion animations.

## 🛠️ Tech Stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS v4, Lucide Icons, Recharts, Framer Motion
- **Backend API & Workers:** NestJS 11, Node.js, RxJS, Passport/JWT, Class Validator
- **OCR Service:** Python 3.11, EasyOCR, Pillow, Psycopg2, Pika (RabbitMQ client)
- **Database & ORM:** PostgreSQL, Prisma ORM
- **Infrastructure:** Docker, Docker Compose, RabbitMQ

## 🚦 Getting Started

### Prerequisites

- Node.js (v20+ recommended)
- Docker & Docker Compose
- Python 3.10+ (for OCR service)

### 1. Start Infrastructure Services

Spin up PostgreSQL and RabbitMQ using Docker:

```bash
docker compose up -d
```

- **PostgreSQL:** `localhost:5432` (User: `postgres`, Password: `postgres`, Database: `ticketing`)
- **RabbitMQ Management Console:** `http://localhost:15672` (User: `guest`, Password: `guest`)

### 2. Database Setup

```bash
# Navigate to database package
cd packages/database

# Run Prisma migrations & seed initial data
npx prisma db push
npx prisma db seed
```

### 3. Run Development Servers

From the root directory:

```bash
npm run dev
```

This starts all applications concurrently using Turborepo:
- **Web Portal:** `http://localhost:3000`
- **Backend API:** `http://localhost:3001`
- **OCR Microservice:** `python apps/ocr-service/main.py`
