# HNG DevOps Stage 1 — Personal API

## Live URL
https://hngoyinyimika.duckdns.org

## Description
A REST API built with Node.js and Express, deployed
on AWS EC2 with Nginx as a reverse proxy and PM2
for process management.

## How to Run Locally

### Requirements
- Node.js v20+
- npm

### Steps
```bash
git clone https://github.com/yourusername/hng-devops-stage-1
cd hng-devops-stage-1
npm install
node index.js
``
API runs on http://localhost:3000

## Endpoints

| Endpoint | Method | Response |
|---|---|---|
| / | GET | {"message": "API is running"} |
| /health | GET | {"message": "healthy"} |
| /me | GET | {"name":"...","email":"...","github":"..."} |

## Tech Stack
- Node.js + Express
- Nginx (reverse proxy)
- PM2 (process manager)
- AWS EC2 Ubuntu 22.04
- DuckDNS
- Let's Encrypt SSL

## Author
OyinyimikaAdefehinti
