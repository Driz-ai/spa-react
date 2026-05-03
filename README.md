# React SPA Portfolio Platform

## 📌 Description
This is a Single Page Application (SPA) built with React that allows users to:
- View a list of projects
- Add new projects dynamically
- Search and filter projects

## 🚀 Features
- Component-based architecture
- State management using useState
- Dynamic project creation
- Real-time search filtering
- Responsive design

## 🧩 Component Structure
- App.jsx (Main container)
- Header.jsx
- Footer.jsx
- SearchBar.jsx
- ProjectForm.jsx
- ProjectList.jsx
- ProjectCard.jsx

## 🔄 State Management
- Projects stored in App component
- Search term stored in App
- Props passed to child components

## 🎯 Event Handling
- Form submission handled in ProjectForm
- Input change handled in SearchBar

## 🧪 Testing
- Unit tests using Vitest and React Testing Library
- Tests include:
  - App rendering
  - Adding projects
  - Search functionality

## ⚙️ Installation
```bash
npm install
npm run dev