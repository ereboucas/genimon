# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Genimon is an interactive distance-learning platform built as an RPG-style board game. Students, teachers, and content creators interact through hexagonal grid-based maps containing educational content (knowledge, quizzes, challenges, solutions). The project targets a Brazilian Portuguese audience.

## Commands

```bash
# Install dependencies
npm install

# Import MongoDB database (requires local MongoDB running on localhost:27017)
mongoimport -d genimon dump/genimon

# Start the server (runs on http://localhost:3000)
node app.js
```

There are no test, lint, or build commands configured.

## Architecture

**Backend:** Single Express.js 3.1.0 server (`app.js`) connecting to a local MongoDB instance. REST API serves map data and cell content via `/cells/:map_name` and `/maps/:map_name` endpoints.

**Frontend:** Vanilla JavaScript with jQuery. Two main pages:
- `public/index.html` — Avatar/role selection and map picker
- `public/map.html` — Game board rendered on HTML5 canvas via KineticJS (hexagonal grid)

**Key frontend files:**
- `public/javascripts/map.js` — Core game logic: hex grid rendering, cell interactions, content modal triggers
- `public/javascripts/modal.js` — Modal dialog for cell content display/editing
- `public/javascripts/genimon.js` — Namespace and role definitions (Player, Coach, Creator)

**Data:** MongoDB stores cells (content per hex) and maps (board configuration). Map visual configs live in `public/maps/<map_name>/config.json`.

## Important Notes

- Dependencies are from 2013-2014 era (Express 3.x, MongoDB driver 1.x) — may require Node.js v0.10–v0.12 to run
- `POST /maps/:map_name` endpoint is stubbed but not implemented
- Code comments in `map.js` note the code needs refactoring
