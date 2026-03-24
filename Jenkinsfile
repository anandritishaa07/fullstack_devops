pipeline {
    agent any

    stages {
        stage('Clone Code') {
            steps {
                git branch: 'main', url: 'https://github.com/anandritishaa07/fullstack_devops.git'
            }
        }

        stage('Build Docker') {
            steps {
                echo 'Building Docker images...'
            }
        }

        stage('Push to DockerHub') {
            steps {
                echo 'Pushing images to DockerHub...'
            }
        }

        stage('Success') {
            steps {
                echo 'CI/CD Pipeline executed successfully!'
            }
        }
    }
}