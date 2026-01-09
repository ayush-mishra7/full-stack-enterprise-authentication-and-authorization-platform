# AuthX - Enterprise Authentication & Authorization Platform

> **A production-grade Identity and Access Management (IAM) system built for scalability, security, and developer experience.**

![Main Dashboard](images/main_page.png)

## 💡 Overview

AuthX is not just a login page. It is a **comprehensive authentication infrastructure** designed to handle complex security requirements. Built with a **Spring Boot 3.2** backend and **React 18** frontend, it implements industry-standard protocols including:

-   **Stateless JWT Authentication**: Scalable, session-less security.
-   **Refresh Token Rotation**: Prevents replay attacks and token theft.
-   **Role-Based Access Control (RBAC)**: Granular permissions for Users and Admins.
-   **Hexagonal Architecture**: Domain-driven design ensuring maintainability.

---

## 📸 Interface Preview

### Secure Login & Registration
Clean, accessible forms with client-side validation and immediate feedback.

| Login Screen | Sign Up Screen |
|:---:|:---:|
| ![Login](images/login.png) | ![Sign Up](images/sign_up.png) |

### User Profile & Session Management
Users can manage their profile and view active session details (Access/Refresh tokens).

![User Profile](images/profile.png)

---

## 🚀 Key Features

### 🛡️ Core Security
-   **BCrypt Password Hashing**: Strength 10 encryption for zero-knowledge storage.
-   **HTTP-Only Cookie Support**: Ready for XSS-proof token storage.
-   **CORS Configuration**: Production-ready cross-origin resource sharing policies.

### 🏗️ Engineering Excellence
-   **Dockerized Deployment**: Full stack (DB, Backend, Frontend) spins up in one command.
    ![Docker Containers](images/docker.png)
-   **Global Exception Handling**: Centralized error management for consistent API responses.
-   **Type Safety**: Full TypeScript implementation on the frontend.
-   **Data Seeding**: Automatic initialization of Roles and Admin accounts.

---

## 🛠 Tech Stack

### **Backend (The Core)**
-   **Java 17 & Spring Boot 3.2**: High-performance verified runtime.
-   **Spring Security 6**: The gold standard for Java security.
-   **PostgreSQL**: Robust relational database for identity storage.
-   **JJWT**: JSON Web Token creation and verification.

### **Frontend (The Interface)**
-   **React 18**: Modern component-based view layer.
-   **TypeScript**: Static typing for bug reduction.
-   **Tailwind CSS**: Utility-first styling for a pixel-perfect "2026" aesthetic.
-   **Vite**: Next-generation frontend tooling.

---

## ⚡ Quick Start

**Prerequisite**: Docker Desktop installed.

1.  **Clone the repository**
2.  **Configure Environment**:
    ```bash
    cp .env.example .env
    # Update JWT_SECRET in .env with a secure random string
    ```
3.  **Run with Docker**:
    ```bash
    docker-compose up -d --build
    ```
4.  **Access App**:
    -   Frontend: [http://localhost:3000](http://localhost:3000)
    -   Backend API: [http://localhost:8080/api/v1](http://localhost:8080/api/v1)

---

## 🧪 Testing the Flow

1.  **Register**: Create a new account at `/register`.
2.  **Auto-Role Assignment**: The backend automatically assigns the `ROLE_USER` permission.
3.  **Login**: Access restricted routes like `/profile`.
4.  **Token Refresh**: Wait 15 minutes or manually trigger a refresh to see the rotation mechanism in action.

---

## Author

-   **Ayush Mishra**

---

## 📄 License
MIT License - Open for modification and distribution.
