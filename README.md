# Code Challenge

## Overview

**Code Challenge** is an initiative designed to empower university students to enhance their programming skills through collaborative learning. This platform serves as a central hub where students can participate in coding challenges, share their solutions and learn from their peers. The core philosophy of the project is to foster a community where developers can **grow together**.

The platform provides a space to document different coding problems and their corresponding solutions, making it an invaluable resource for students preparing for technical interviews or looking to sharpen their problem-solving abilities.

## Tech Stack

The application is built using a modern MERN-like stack (substituting Express with NestJS for better scalability and type safety):

### Frontend (`/UI`)

- **Framework**: React.js
- **Description**: A responsive and interactive user interface that allows users to browse challenges and view code snippets seamlessly.

### Backend (`/API`)

- **Framework**: NestJS (TypeScript)
- **Description**: A modular, efficient and scalable server-side application that handles business logic, user authentication and challenge management.
- **Database**: MongoDB (NoSQL database used to store challenge descriptions, user profiles, and solution entries).

## Project Structure

The repository is organized into two main directories:

```text
code-challenge-app/
├── UI/           # React frontend application
└── API/          # NestJS backend application

```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (Local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**:

```bash
git clone https://github.com/DavidKMuchiri/CodeChallenge
cd code-challenge-app

```

2. **Setup Backend (API)**:

```bash
cd API
npm install
# Create a .env file and add your MONGODB_URI
npm run start:dev

```

3. **Setup Frontend (UI)**:

```bash
cd ../UI
npm install
npm start

```

## Contribution

We believe in growing together! If you have ideas for new features or want to add a new set of challenges:

1. Fork the project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.
