# Event Tracker – Distributed Event Ingestion System

## Overview

Event Tracker is a **distributed event ingestion system** that collects user activity events through a REST API and processes them asynchronously using a message queue.

The system uses **RabbitMQ** for message queuing and **MongoDB** for storing processed events. A background worker consumes events from the queue and persists them into the database.

All services run using **Docker containers**.

---

## Architecture

The system follows an **event-driven architecture**.

Client applications send event data to the API.
The API publishes the event to a RabbitMQ queue.
A worker service consumes messages from the queue and stores them in MongoDB.

```
Client
   │
   ▼
Express API (Port 3000)
   │
   ▼
RabbitMQ Queue (user_activities)
   │
   ▼
Consumer Worker
   │
   ▼
MongoDB Database
```

---

## Tech Stack

* Node.js
* Express.js
* RabbitMQ
* MongoDB
* Mongoose
* Docker & Docker Compose
* UUID

---

## Project Structure

```
event-tracker
│
├── api
│   └── src
│       ├── controllers
│       │   └── activityController.js
│       ├── routes
│       │   └── activityRoutes.js
│       ├── middlewares
│       │   └── rateLimiter.js
│       └── server.js
│
├── consumer
│   └── src
│       ├── services
│       │   └── activityProcessor.js
│       └── worker.js
│
├── docker-compose.yml
├── API_DOCS.md
└── README.md
```

---

## API Endpoint

### POST /api/v1/activities

This endpoint receives a user activity event and sends it to the message queue.

### Request Body

```json
{
  "userId": "user123",
  "eventType": "login",
  "timestamp": "2023-10-27T10:00:00Z",
  "payload": {
    "device": "desktop",
    "browser": "Chrome"
  }
}
```

### Response

```
202 Accepted
```

```json
{
  "message": "Event queued successfully"
}
```

---

## Running the Project

Make sure **Docker Desktop is running**.

Start all services:

```
docker compose up --build
```

This will start the following containers:

* API service
* RabbitMQ message broker
* Consumer worker
* MongoDB database

---

## Accessing Services

API server

```
http://localhost:3000
```

RabbitMQ dashboard

```
http://localhost:15672
```

Login credentials

```
username: guest
password: guest
```

---

## Example API Request (PowerShell)

```
Invoke-RestMethod -Uri "http://localhost:3000/api/v1/activities" `
-Method POST `
-Headers @{"Content-Type"="application/json"} `
-Body '{"userId":"user123","eventType":"login","timestamp":"2023-10-27T10:00:00Z","payload":{"device":"desktop","browser":"Chrome"}}'
```

---

## Verifying Stored Events

Enter the MongoDB container:

```
docker exec -it event-tracker-database-1 mongosh
```

Then run:

```
use activity_db
db.activities.find().pretty()
```

---

## Example Stored Event

```
{
  userId: "user123",
  eventType: "login",
  payload: { device: "desktop", browser: "Chrome" },
  processedAt: ISODate(...)
}
```

---

## Summary

This project demonstrates:

* Event-driven architecture
* Asynchronous event processing
* Message queues using RabbitMQ
* Background worker services
* MongoDB data persistence
* Dockerized microservices
