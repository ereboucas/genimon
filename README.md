# Genimon

An interactive distance-learning platform built as an RPG-style board game. Students, teachers, and content creators navigate hexagonal grid-based maps filled with educational content such as knowledge cards, quizzes, challenges, and solutions.

## User Roles

- **Jogador (Player)** — navigates the board and interacts with content
- **Treinador (Coach)** — guides players through the learning path
- **Criador (Creator)** — builds and edits map content

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) (for MongoDB)
- [mise](https://mise.jdx.dev/) (for Node.js version management)

## Setup

Install Node.js and project dependencies:

```bash
mise install
npm install
```

Start MongoDB:

```bash
docker compose -f docker-compose-dev.yml up -d
```

Import the database seed data:

```bash
docker exec -it $(docker compose -f docker-compose-dev.yml ps -q mongodb) mongorestore /dump
```

## Running

```bash
node app.js
```

Open http://localhost:3000, pick a role and a map, then press play.

## Environment Variables

| Variable    | Default                       | Description          |
|-------------|-------------------------------|----------------------|
| `PORT`      | `3000`                        | Server listen port   |
| `MONGO_URL` | `mongodb://localhost:27017`   | MongoDB connection URL |
