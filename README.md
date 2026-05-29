# Gmail-AI-Capstone
# Draftly - Gmail AI Reply Agent

## Overview

Draftly is an AI-powered Gmail Reply Assistant that automates email response drafting while keeping users in complete control of the final message.

The application integrates with Gmail using OAuth2, fetches incoming emails, analyzes email context and conversation history, generates AI-powered draft responses, and allows users to review, edit, approve, or reject drafts before sending them.

---

## Features

### Gmail Integration

* Secure Gmail authentication using OAuth2
* Fetch unread and recent emails
* Retrieve email metadata
* Support email thread conversations
* Gmail API integration for sending replies

### AI Draft Generation

* Generate contextual email replies using AI
* Support multiple tones:

  * Professional
  * Formal
  * Friendly
  * Concise
* Utilize thread history for better responses
* Learn from user email patterns

### Draft Management

* Generate draft replies
* Edit generated drafts
* Approve or reject drafts
* Maintain draft history

### Reply Sending

* Send approved emails via Gmail API
* Preserve thread integrity
* Maintain proper Gmail metadata and headers

### Logging & Audit

* Store all generated drafts
* Track approval and rejection actions
* Monitor sent emails
* Maintain audit logs for debugging and compliance

### Security

* OAuth2 Authentication
* Token Encryption
* Secure Credential Storage
* Input Validation
* Rate Limiting

---

## System Architecture

```text
User
  |
  v
OAuth2 Authentication
  |
  v
Gmail API
  |
  v
Email Service
  |
  v
AI Draft Service
  |
  v
Draft Management Service
  |
  v
Reply Service
  |
  v
Audit & Logging
```

---

## Technology Stack

| Layer          | Technology    |
| -------------- | ------------- |
| Backend        | Node.js       |
| Framework      | Express.js    |
| Database       | PostgreSQL    |
| ORM            | Prisma        |
| Authentication | Google OAuth2 |
| AI Model       | OpenAI GPT    |
| Queue          | BullMQ        |
| Cache          | Redis         |
| Logging        | Winston       |
| Documentation  | Swagger       |
| Deployment     | Docker        |

---

## Database Design

### Users

Stores user information and OAuth credentials.

| Field               | Type      |
| ------------------- | --------- |
| id                  | UUID      |
| name                | String    |
| email               | String    |
| gmail_access_token  | Text      |
| gmail_refresh_token | Text      |
| created_at          | Timestamp |

### Emails

Stores fetched Gmail messages.

| Field            | Type      |
| ---------------- | --------- |
| id               | UUID      |
| user_id          | UUID      |
| gmail_message_id | String    |
| thread_id        | String    |
| sender           | String    |
| subject          | String    |
| body             | Text      |
| received_at      | Timestamp |

### Drafts

Stores AI-generated drafts.

| Field             | Type      |
| ----------------- | --------- |
| id                | UUID      |
| email_id          | UUID      |
| generated_content | Text      |
| edited_content    | Text      |
| tone              | String    |
| status            | String    |
| created_at        | Timestamp |

### Sent Emails

| Field            | Type      |
| ---------------- | --------- |
| id               | UUID      |
| draft_id         | UUID      |
| gmail_message_id | String    |
| sent_at          | Timestamp |

### Audit Logs

| Field      | Type      |
| ---------- | --------- |
| id         | UUID      |
| user_id    | UUID      |
| action     | String    |
| details    | Text      |
| created_at | Timestamp |

---

## API Endpoints

### Authentication

#### Login

```http
GET /api/auth/google
```

#### OAuth Callback

```http
GET /api/auth/google/callback
```

---

### Emails

#### Fetch Emails

```http
GET /api/emails
```

#### Get Email Details

```http
GET /api/emails/:id
```

---

### Drafts

#### Generate Draft

```http
POST /api/drafts/generate
```

Request:

```json
{
  "emailId": "123",
  "tone": "professional"
}
```

#### Update Draft

```http
PUT /api/drafts/:id
```

#### Approve Draft

```http
POST /api/drafts/:id/approve
```

#### Reject Draft

```http
POST /api/drafts/:id/reject
```

---

### Replies

#### Send Reply

```http
POST /api/replies/send
```

Request:

```json
{
  "draftId": "123"
}
```

---

## Project Structure

```text
draftly/
│
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── repositories/
│   ├── middleware/
│   ├── models/
│   ├── jobs/
│   ├── utils/
│   ├── config/
│   └── app.js
│
├── prisma/
├── docs/
├── tests/
│
├── Dockerfile
├── docker-compose.yml
├── package.json
├── .env
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/<username>/draftly.git

cd draftly
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
PORT=3000

DATABASE_URL=

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=

OPENAI_API_KEY=

JWT_SECRET=

REDIS_HOST=localhost
REDIS_PORT=6379
```

---

## Run Locally

Development Mode:

```bash
npm run dev
```

Production Mode:

```bash
npm start
```

---

## Docker Setup

Build Image:

```bash
docker build -t draftly .
```

Run Container:

```bash
docker run -p 3000:3000 draftly
```

Using Docker Compose:

```bash
docker-compose up -d
```

---

## AI Draft Workflow

```text
Fetch Email
     |
     v
Retrieve Thread History
     |
     v
Analyze User Writing Style
     |
     v
Generate AI Draft
     |
     v
Save Draft
     |
     v
User Review
     |
     v
Approve / Reject
     |
     v
Send Email
```

---

## Error Handling

### Gmail API Failure

* Retry failed requests
* Queue failed jobs
* Notify users if retries are exhausted

### OAuth Token Expiry

* Refresh access token automatically
* Retry original request

### AI Service Failure

* Return fallback response
* Log failure for monitoring

---

## Security Measures

* OAuth2 Authentication
* HTTPS Communication
* Token Encryption (AES-256)
* JWT Authorization
* Input Validation
* Rate Limiting
* Secure Secret Management

---

## Future Enhancements

* Multi-language support
* Smart email categorization
* Calendar integration
* Slack and Microsoft Teams integration
* Sentiment analysis
* Personalized AI prompts
* Email prioritization

---

## Design Decisions

* **Node.js & Express.js** for lightweight and scalable backend development.
* **PostgreSQL** for reliable relational data storage.
* **Prisma ORM** for maintainable database interactions.
* **Redis & BullMQ** for background processing and retries.
* **OpenAI GPT** for intelligent reply generation.
* **OAuth2** for secure Gmail integration.
* **Docker** for consistent deployment environments.

---

## Author

**Tishon Chattopadhyay**

Backend Engineering Launchpad Case Study Submission

Draftly - Gmail AI Reply Agent
