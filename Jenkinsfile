pipeline {
    agent any

    stages {
        stage('Clone Code') {
            steps {
                git branch: 'main', url: 'https://github.com/anandritishaa07/fullstack_devops.git'
            }
        }

        stage('Build Backend Image') {
            steps {
                sh 'docker build -t ritishaa07iiitk/2023bec0014_14_backend ./backend'
            }
        }

        stage('Build Frontend Image') {
            steps {
                sh 'docker build -t ritishaa07iiitk/2023bec0014_14_frontend ./frontend'
            }
        }

        stage('Push to DockerHub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-cred', usernameVariable: 'USER', passwordVariable: 'PASS')]) {
                    sh 'echo $PASS | docker login -u $USER --password-stdin'
                    sh 'docker push ritishaa07iiitk/2023bec0014_14_backend'
                    sh 'docker push ritishaa07iiitk/2023bec0014_14_frontend'
                }
            }
        }
    }
}