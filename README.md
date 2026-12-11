# Biuro Szyfrów

**Break the Enigma code the way the Polish mathematicians did.**

Biuro Szyfrów is a web game about the Polish cryptanalysis of the Enigma machine. Players use a faithful Enigma simulator, then rediscover step by step the methods invented in Warsaw in the 1930s: Rejewski's cycles, the cyclometer and its catalogue, Zygalski's perforated sheets and the bomba.

## Historical context

In December 1932, Marian Rejewski, a mathematician at the Polish Cipher Bureau (Biuro Szyfrów), reconstructed the internal wiring of the German military Enigma using permutation theory, helped by documents obtained by French intelligence. With Jerzy Różycki and Henryk Zygalski, he then built methods and machines to recover the daily keys. In July 1939, five weeks before the war, Poland shared these results with French and British intelligence, laying the groundwork for the later work at Bletchley Park.

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, SVG, Canvas, Framer Motion |
| Backend | Java 21, Spring Boot 4, Spring Security, JWT, WebSockets |
| Database | PostgreSQL 17, Flyway |
| Tests | JUnit 5, Testcontainers, Vitest, Testing Library, Playwright |
| Tooling | Docker Compose, GitHub Actions |

## Project structure

```
biuro-szyfrow/
├── backend/              Spring Boot REST API
├── frontend/             React + TypeScript single-page app
├── docker-compose.yml    Local PostgreSQL database
└── .github/workflows/    Continuous integration
```

## Getting started

Requirements: Git, Java 21, Node.js 22, Docker.

```bash
git clone https://github.com/tatianablsc/biuro-szyfrow.git
cd biuro-szyfrow
cp .env.example .env
docker compose up -d
```

Backend (http://localhost:8080/actuator/health):

```bash
cd backend
./mvnw spring-boot:run
```

Frontend (http://localhost:5173):

```bash
cd frontend
npm install
npm run dev
```

## Tests

```bash
cd backend && ./mvnw verify
cd frontend && npm test
```

Backend tests start a real PostgreSQL database in a container with Testcontainers, so Docker must be running. Every push runs the backend and frontend test suites on GitHub Actions.

## Roadmap

- [x] Phase 0: project setup (monorepo, Docker Compose, Flyway, CI)
- [ ] Phase 1: the Enigma machine (TypeScript engine, interactive SVG machine, first deployment)
- [ ] Phase 2: backend and accounts (Java engine, JWT, puzzles API, progress)
- [ ] Phase 3: story mode, chapters 1 and 2 (Rejewski's cycles)
- [ ] Phase 4: chapters 3 to 5 (cyclometer, Zygalski sheets, bomba)
- [ ] Phase 5: social and real time (daily challenge, races, badges)
- [ ] Phase 6: polish (end-to-end tests, responsive UI, full English version)
