# 🛍️ Shopping Mall Microservice

A simple **Shopping Mall Microservices application** built and deployed using **Docker, Docker Compose, Jenkins, GitHub, and AWS EC2**.

This project is created to demonstrate a practical **DevOps CI/CD workflow** from source code to containerized deployment.

---

# 📌 Project Overview

The project contains separate frontend and backend services.

Instead of running the entire application as one application, the project separates components into independent services.

```text
                    👤 USER
                      |
                      v
                🌐 FRONTEND
                      |
                      v
                ⚙️ BACKEND
                      |
                      v
                  SERVICES
```

The project is deployed in two steps:

```text
PART 1
GitHub → Docker → Docker Compose → Application

PART 2
GitHub → Jenkins → Docker → Docker Compose → Application
```

---

# 🏗️ Project Architecture

```text
                     GitHub
                        |
                        |
             +----------+----------+
             |                     |
             v                     v
         Frontend              Backend
          Service               Service
             |                     |
             +----------+----------+
                        |
                        v
                 Docker Compose
                        |
                        v
                    AWS EC2
                        |
                        v
                 Shopping Mall
                   Website
```

---

# 📁 Project Structure

```text
shopping-mall-microservice/
│
├── frontend/
│   ├── index.html
│   └── Dockerfile
│
├── backend/
│   ├── Dockerfile
│   └── ...
│
├── docker-compose.yml
├── Jenkinsfile
└── README.md
```

---

# 🛠️ Technologies Used

* Git
* GitHub
* Linux / Ubuntu
* AWS EC2
* Docker
* Docker Compose
* Jenkins
* Jenkins Pipeline
* HTML
* Backend API
* CI/CD

---

# 🚀 PART 1 — DEPLOY USING DOCKER

The first objective is to build and run the application manually using Docker.

```text
Developer
    |
    v
GitHub
    |
    v
Clone Repository
    |
    v
Docker Build
    |
    v
Docker Images
    |
    v
Docker Compose
    |
    v
Containers
    |
    v
Application
```

---

## Step 1 — Launch an AWS EC2 Instance

Create an Ubuntu EC2 instance.

Recommended for a learning project:

```text
OS       : Ubuntu
Instance : t2.micro / t3.micro
Storage  : 20 GB
```

Allow these ports in the Security Group:

```text
22    SSH
80    HTTP
8080  Jenkins
```

> Only open port 8080 when you need to access Jenkins. For a production deployment, restrict access instead of exposing Jenkins publicly.

Connect to the server:

```bash
ssh -i your-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

---

# Step 2 — Update Ubuntu

```bash
sudo apt update
sudo apt upgrade -y
```

---

# Step 3 — Install Git

```bash
sudo apt install git -y
```

Verify:

```bash
git --version
```

---

# Step 4 — Install Docker

Install Docker on the Ubuntu server.

Verify:

```bash
docker --version
```

Also verify Docker Compose:

```bash
docker compose version
```

If Docker requires sudo, add the Ubuntu user to the Docker group:

```bash
sudo usermod -aG docker $USER
```

Then log out and log back in.

Test:

```bash
docker ps
```

---

# Step 5 — Clone GitHub Repository

Clone the project:

```bash
git clone git@github.com:Rushikeshbilgaye/shopping-mall-microservice.git
```

Enter the project:

```bash
cd shopping-mall-microservice
```

Check files:

```bash
ls
```

Expected:

```text
backend
frontend
docker-compose.yml
Jenkinsfile
README.md
```

---

# Step 6 — Build Frontend Docker Image

Move into frontend:

```bash
cd frontend
```

Build the Docker image:

```bash
docker build -t shopping-mall-frontend .
```

Check image:

```bash
docker images
```

You should see:

```text
shopping-mall-frontend
```

---

# Step 7 — Build Backend Docker Image

Go back to the project directory:

```bash
cd ..
```

Move into backend:

```bash
cd backend
```

Build:

```bash
docker build -t shopping-mall-backend .
```

Check:

```bash
docker images
```

You should see:

```text
shopping-mall-backend
```

---

# Step 8 — Run Docker Containers Manually

For example, run the frontend:

```bash
docker run -d \
  --name shopping-frontend \
  -p 80:80 \
  shopping-mall-frontend
```

Check:

```bash
docker ps
```

Open:

```text
http://YOUR_EC2_PUBLIC_IP
```

Your shopping mall website should now be accessible.

---

# Step 9 — Run Using Docker Compose

Instead of starting every container manually, use Docker Compose.

Go to the project root:

```bash
cd ~/shopping-mall-microservice
```

Build and start all services:

```bash
docker compose up -d --build
```

Check:

```bash
docker compose ps
```

Check logs:

```bash
docker compose logs
```

Follow logs:

```bash
docker compose logs -f
```

Docker Compose allows the application's multiple services to be defined and started together from the Compose file.

---

# Step 10 — Test the Application

Open your browser:

```text
http://YOUR_EC2_PUBLIC_IP
```

Check containers:

```bash
docker ps
```

You should see your frontend and backend containers running.

---

# Step 11 — Stop the Application

```bash
docker compose down
```

Start it again:

```bash
docker compose up -d
```

---

# 🐳 Docker Workflow Completed

At this point you have completed:

```text
GitHub
   ↓
Git Clone
   ↓
Dockerfile
   ↓
Docker Build
   ↓
Docker Images
   ↓
Docker Compose
   ↓
Containers
   ↓
Application
```

---

# 🚀 PART 2 — DEPLOY USING JENKINS

Now we automate the Docker deployment.

Instead of manually doing:

```bash
git clone
docker build
docker compose up
```

Jenkins will perform the process automatically.

The Jenkins Pipeline is stored as a `Jenkinsfile` in source control, which is the standard Pipeline-as-Code approach.

---

# 🔄 Jenkins CI/CD Architecture

```text
                 Developer
                     |
                     v
                  GitHub
                     |
                     v
                  Jenkins
                     |
              +------+------+
              |             |
              v             v
           Checkout       Build
              |             |
              +------+------+
                     |
                     v
                Docker Build
                     |
                     v
              Docker Compose
                     |
                     v
                Deployment
                     |
                     v
                 AWS EC2
                     |
                     v
              Shopping Mall
```

---

# Step 1 — Install Jenkins

On Ubuntu:

```bash
sudo apt update
```

Install Java:

```bash
sudo apt install fontconfig openjdk-21-jre -y
```

Verify:

```bash
java -version
```

Install Jenkins according to the official Jenkins installation instructions.

Start Jenkins:

```bash
sudo systemctl start jenkins
```

Enable Jenkins:

```bash
sudo systemctl enable jenkins
```

Check:

```bash
sudo systemctl status jenkins
```

---

# Step 2 — Open Jenkins

Find your EC2 public IP:

```bash
curl ifconfig.me
```

Open:

```text
http://YOUR_EC2_PUBLIC_IP:8080
```

Complete the Jenkins setup wizard.

---

# Step 3 — Install Required Jenkins Plugins

Go to:

```text
Manage Jenkins
      ↓
Plugins
```

Make sure Pipeline functionality is installed.

For Docker-based Pipeline integration, Jenkins provides the Docker Pipeline plugin.

Useful plugins include:

```text
Pipeline
Git
GitHub
Docker Pipeline
Credentials Binding
```

---

# Step 4 — Give Jenkins Permission to Use Docker

Jenkins needs permission to communicate with Docker.

Run:

```bash
sudo usermod -aG docker jenkins
```

Restart Jenkins:

```bash
sudo systemctl restart jenkins
```

Check Docker:

```bash
sudo -u jenkins docker ps
```

If this command works, Jenkins can communicate with Docker.

---

# Step 5 — Configure GitHub Access

If your repository is public, Jenkins can clone it directly.

For a private repository, configure GitHub credentials in Jenkins.

Go to:

```text
Jenkins
   ↓
Manage Jenkins
   ↓
Credentials
   ↓
Global
   ↓
Add Credentials
```

For SSH authentication, add your GitHub SSH private key as an SSH credential.

---

# Step 6 — Create Jenkins Pipeline

From Jenkins:

```text
Dashboard
   ↓
New Item
```

Enter:

```text
shopping-mall-microservice
```

Select:

```text
Pipeline
```

Click:

```text
OK
```

---

# Step 7 — Configure Pipeline From GitHub

In the Pipeline configuration:

```text
Pipeline
   ↓
Definition
```

Select:

```text
Pipeline script from SCM
```

SCM:

```text
Git
```

Repository:

```text
git@github.com:Rushikeshbilgaye/shopping-mall-microservice.git
```

Branch:

```text
*/main
```

Script Path:

```text
Jenkinsfile
```

Save.

---

# Step 8 — Jenkinsfile

Create this file in the root of the repository:

```text
Jenkinsfile
```

Basic pipeline:

```groovy
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Deploy Application') {
            steps {
                sh 'docker compose down || true'
                sh 'docker compose up -d'
            }
        }

        stage('Verify') {
            steps {
                sh 'docker compose ps'
            }
        }
    }
}
```

This keeps the deployment simple: Jenkins checks out the repository, builds the Compose services, starts them, and verifies the running stack.

Jenkins supports Docker interaction from Pipeline, including building images and working with Docker-based execution environments.

---

# Step 9 — Push Jenkinsfile to GitHub

From your project directory:

```bash
git add Jenkinsfile
```

Commit:

```bash
git commit -m "Add Jenkins CI/CD pipeline"
```

Push:

```bash
git push origin main
```

---

# Step 10 — Run Jenkins Pipeline

Go to:

```text
Jenkins
   ↓
shopping-mall-microservice
   ↓
Build Now
```

Jenkins will execute:

```text
Checkout
   ↓
Build Docker Images
   ↓
Deploy Application
   ↓
Verify
```

---

# Step 11 — Check Jenkins Console Output

Open:

```text
Build
   ↓
Console Output
```

You should see commands similar to:

```text
[Pipeline] stage
[Pipeline] { (Checkout)

[Pipeline] stage
[Pipeline] { (Build Docker Images)

docker compose build

[Pipeline] stage
[Pipeline] { (Deploy Application)

docker compose up -d

[Pipeline] stage
[Pipeline] { (Verify)

docker compose ps

Finished: SUCCESS
```

---

# Step 12 — Verify Docker

On your EC2 server:

```bash
docker ps
```

Check Compose:

```bash
docker compose ps
```

Check logs:

```bash
docker compose logs
```

---

# Step 13 — Access Website

Open:

```text
http://YOUR_EC2_PUBLIC_IP
```

Your Shopping Mall application should be running.

---

# 🔁 Complete CI/CD Workflow

After the Jenkins setup, your workflow becomes:

```text
Developer
    |
    | git push
    v
GitHub
    |
    | webhook / build trigger
    v
Jenkins
    |
    v
Checkout
    |
    v
Docker Build
    |
    v
Docker Compose
    |
    v
Deploy
    |
    v
AWS EC2
    |
    v
Shopping Mall Website
```

---

# 🧪 Useful Troubleshooting Commands

## Check Docker

```bash
docker --version
```

## Check Compose

```bash
docker compose version
```

## Check running containers

```bash
docker ps
```

## Check all containers

```bash
docker ps -a
```

## Check images

```bash
docker images
```

## Check Compose services

```bash
docker compose ps
```

## View logs

```bash
docker compose logs
```

## Restart application

```bash
docker compose down
docker compose up -d --build
```

## Remove unused Docker resources

```bash
docker system prune
```

---

# ⚠️ Common Docker/Jenkins Problems

### Container name already exists

Error:

```text
Conflict. The container name is already in use
```

Check:

```bash
docker ps -a
```

Remove the old container:

```bash
docker rm -f container-name
```

Then run the deployment again.

---

### Jenkins cannot access Docker

Check:

```bash
sudo -u jenkins docker ps
```

If permission is denied:

```bash
sudo usermod -aG docker jenkins
sudo systemctl restart jenkins
```

---

### Docker Compose file not found

Make sure Jenkins is executing from the project root:

```bash
pwd
ls
```

You should see:

```text
docker-compose.yml
Jenkinsfile
frontend/
backend/
```

---

# 📈 Future Improvements

After completing Docker + Jenkins, the project can be upgraded to:

```text
GitHub
   ↓
Jenkins
   ↓
Docker
   ↓
Docker Hub
   ↓
AWS EC2
```

Then:

```text
GitHub
   ↓
Jenkins
   ↓
Docker
   ↓
Docker Hub
   ↓
AWS EKS
   ↓
Kubernetes
```

You can also add:

* [ ] Docker Hub image push
* [ ] GitHub Webhook
* [ ] Automated testing
* [ ] Nginx reverse proxy
* [ ] HTTPS
* [ ] Terraform
* [ ] AWS ECR
* [ ] Kubernetes
* [ ] AWS EKS
* [ ] Prometheus
* [ ] Grafana
* [ ] CloudWatch
* [ ] SonarQube
* [ ] Trivy security scanning

---

# 🎯 What This Project Demonstrates

By completing this project, you demonstrate practical knowledge of:

```text
Linux
 ↓
Git & GitHub
 ↓
Docker
 ↓
Docker Compose
 ↓
Jenkins
 ↓
CI/CD
 ↓
AWS EC2
 ↓
Microservices
```

This makes the project useful as a **DevOps portfolio and interview project**.

---

# 👨‍💻 Author

## Rushikesh Bilgaye

**DevOps & Cloud Enthusiast**

### Skills

* AWS
* Linux
* Git & GitHub
* Docker
* Docker Compose
* Jenkins
* Kubernetes
* Terraform
* CI/CD

---

# ⭐ Project

Repository:

`shopping-mall-microservice`

If this project helped you, consider giving the repository a ⭐.
