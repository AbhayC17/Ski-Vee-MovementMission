# Movement Missions

An interactive children's movement app built with React + Vite.

The child becomes the hero of a short AI-generated story.

Every story contains movement challenges.

The story only continues after the movement step is completed.

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Groq
- Llama
- Vercel Serverless Functions

## Project Structure

movement-missions/

├── api/
│   └── generate-mission.js
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── components/
│   ├── data/
│   ├── services/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md

## Install

npm install

## Run locally

npm run dev

Open:

http://localhost:5173

## AI

Create a .env file:

GROQ_API_KEY=your_key_here

Never put this key in React code.

## Vercel

Push the project to GitHub.

Create a new project on Vercel.

Import the GitHub repository.

Add:

GROQ_API_KEY

to:

Settings → Environment Variables

Deploy.

The API endpoint will automatically be available at:

/api/generate-mission

## How the AI works

The AI receives:

- Child age
- Character
- Story setting
- Approved movement library

The AI generates:

- Story title
- Introduction
- Four story segments
- Movement IDs
- Movement instructions
- Completion message
- Badge

The server validates every movement ID.

The AI cannot create a new exercise.

This is intentional.

## Mission Flow

Setup

↓

AI generates mission

↓

Mission introduction

↓

Story Step 1

↓

Movement

↓

Parent confirms completion

↓

Story Step 2

↓

Movement

↓

Parent confirms completion

↓

Story Step 3

↓

Movement

↓

Parent confirms completion

↓

Story Step 4

↓

Mission Complete

## Future Features

- AI voice narration
- Generated character illustrations
- Camera-based movement recognition
- Parent accounts
- Mission history
- More characters
- More story worlds
- Age-specific difficulty
- Personalized missions
- Daily missions
- Badges
- Streaks
- Analytics