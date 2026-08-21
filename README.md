# 🛍️ Shopping Mall Microservice

A containerized **Shopping Mall Microservices Application** built to demonstrate modern **DevOps, Docker, GitHub, Jenkins, and CI/CD** practices.

The project is structured into separate **frontend and backend services**, allowing each component to be developed, built, deployed, and scaled independently.

---

## 🚀 Project Overview

This project demonstrates how a shopping mall application can be designed using a **microservices-oriented architecture** and deployed using containerization and CI/CD automation.

### Architecture

```text
                    👤 User
                      |
                      v
                🌐 Frontend
                      |
                      v
                🔧 Backend
                      |
                      v
                 Application
                      |
          -------------------------
          |                       |
       Docker                Docker Compose
          |
          v
       Jenkins
          |
          v
        GitHub
```

---

## 🏗️ Project Structure

```text
shopping-mall-microservice/
│
├── backend/
│   ├── Dockerfile
│   └── ...
│
├── frontend/
│   ├── index.html
│   ├── Dockerfile
│   └── ...
│
├── docker-compose.yml
├── Jenkinsfile
└── README.md
```

---

## 🔧 Technologies Used

| Technology         | Purpose                      |
| ------------------ | ---------------------------- |
| 🐧 Linux / Ubuntu  | Server environment           |
| ☁️ AWS EC2         | Cloud infrastructure         |
| 🌐 HTML / Frontend | User interface               |
| ⚙️ Backend Service | Application backend          |
| 🐳 Docker          | Containerization             |
| 🐳 Docker Compose  | Multi-container deployment   |
| 🔨 Jenkins         | CI/CD automation             |
| 🐙 GitHub          | Source code management       |
| 🔐 SSH             | Secure GitHub authentication |

---

## 🧩 Microservices Components

### 🎨 Frontend Service

The frontend provides the shopping mall user interface.

Responsibilities:

* Display shopping mall website
* Provide product/user interaction
* Communicate with backend services
* Run inside a Docker container

---

### ⚙️ Backend Service

The backend provides application-side functionality for the frontend.

Responsibilities:

* Handle backend requests
* Provide APIs to the frontend
* Process application logic
* Run as an independent Docker container

---

## 🐳 Docker

Each application component is containerized using Docker.

Example:

```bash
docker build -t shopping-mall-frontend ./frontend
```

```bash
docker build -t shopping-mall-backend ./backend
```

Run containers:

```bash
docker run -d -p 80:80 shopping-mall-frontend
```

---

## 🐳 Docker Compose

Docker Compose is used to run the frontend and backend services together.

Start the application:

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs
```

Stop the application:

```bash
docker compose down
```

---

## 🔄 CI/CD Pipeline

The project uses **Jenkins** to automate the deployment process.

### Pipeline Flow

```text
Developer
    |
    v
GitHub
    |
    v
Jenkins
    |
    v
Checkout Code
    |
    v
Build Docker Images
    |
    v
Run / Test Containers
    |
    v
Deploy Application
```

### Jenkins Pipeline Stages

The Jenkins pipeline is designed around stages such as:

1. **Checkout**
2. **Build**
3. **Docker Image Creation**
4. **Deploy**
5. **Verification**

The pipeline is defined in:

```text
Jenkinsfile
```

---

## 🔐 GitHub Authentication

GitHub repository access is configured using **SSH authentication**.

Example:

```bash
ssh-keygen -t ed25519 -C "your-email@example.com"
```

Test the connection:

```bash
ssh -T git@github.com
```

Clone the repository:

```bash
git clone git@github.com:Rushikeshbilgaye/shopping-mall-microservice.git
```

---

## ▶️ Run the Project Locally

### 1. Clone Repository

```bash
git clone git@github.com:Rushikeshbilgaye/shopping-mall-microservice.git
```

### 2. Enter Project Directory

```bash
cd shopping-mall-microservice
```

### 3. Build and Start Services

```bash
docker compose up -d --build
```

### 4. Check Containers

```bash
docker ps
```

### 5. Access Application

Open the server IP or configured application URL in your browser.

---

## ☁️ AWS Deployment

This project can be deployed on an **AWS EC2 Ubuntu instance**.

High-level deployment flow:

```text
GitHub
   |
   v
Jenkins
   |
   v
Docker Build
   |
   v
Docker Compose
   |
   v
AWS EC2
   |
   v
Shopping Mall Application
```

---

## 📌 DevOps Concepts Demonstrated

This project helps demonstrate practical knowledge of:

* Git & GitHub
* GitHub SSH authentication
* Linux
* AWS EC2
* Docker
* Dockerfile
* Docker Compose
* Jenkins
* Jenkins Pipeline
* CI/CD
* Containerized deployment
* Microservices architecture
* Infrastructure deployment
* Application troubleshooting

---

## 🛠️ Future Improvements

The project can be extended with:

* [ ] Product microservice
* [ ] User authentication service
* [ ] Cart microservice
* [ ] Order microservice
* [ ] Payment service
* [ ] Database integration
* [ ] API Gateway
* [ ] Kubernetes deployment
* [ ] AWS EKS
* [ ] Terraform infrastructure
* [ ] Docker Hub image publishing
* [ ] Prometheus monitoring
* [ ] Grafana dashboards
* [ ] HTTPS using Nginx / Load Balancer
* [ ] Automated testing

---

## 🎯 Project Objective

The main objective of this project is to gain practical experience in building and deploying a **containerized microservices application** using modern DevOps tools.

The project demonstrates the complete workflow:

```text
Code
 ↓
GitHub
 ↓
Jenkins
 ↓
Docker
 ↓
Docker Compose
 ↓
AWS EC2
 ↓
Application
```

---

## 👨‍💻 Author

**Rushikesh Bilgaye**

### DevOps & Cloud Enthusiast

Interested in:

* AWS
* Linux
* Docker
* Kubernetes
* Terraform
* Jenkins
* CI/CD
* Cloud Infrastructure

---

## ⭐ Repository

GitHub:

**shopping-mall-microservice**

If you find this project useful, consider giving the repository a ⭐.
