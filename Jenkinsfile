pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'git@github.com:Rushikeshbilgaye/shopping-mall-microservice.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t shopping-mall:latest .'
            }
        }

        stage('Stop Old Container') {
            steps {
                sh 'docker rm -f shopping-mall-container || true'
            }
        }

        stage('Run Container') {
            steps {
                sh 'docker run -d --name shopping-mall-container -p 80:80 shopping-mall:latest'
            }
        }

    }
}
