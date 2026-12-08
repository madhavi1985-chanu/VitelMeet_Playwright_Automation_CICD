
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'GitHub repository connected successfully'
                checkout scm
            }
        }

        stage('Check Node and npm') {
            steps {
                bat 'node -v'
                bat 'npm -v'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browser') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'npx playwright test'
            }
        }
    }
}
post {
    always {
        allure results: [[path: 'allure-results']]

        archiveArtifacts(
            artifacts: 'allure-results/**',
            allowEmptyArchive: true
        )
    }
}
