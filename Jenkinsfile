pipeline {
    agent any
    environment {
        HEADLESS = 'true'
        PLAYWRIGHT_HTML_OPEN = 'never'
    }

    stages {
        stage('Install dependencies') {
            steps {
                sh 'npm ci'
                sh 'npx playwright install --with-deps chromium'
            }
        }

        stage('Run backend tests') {
            steps {
                sh 'npm run test:all:backend'
            }
        }

        stage('Run frontend tests') {
            steps {
                sh 'npm run test:all:frontend:chrome'
            }
        }
    }
    post {
        always {
            archiveArtifacts(
                artifacts: 'playwright-report/**,test-results/**',
                allowEmptyArchive: true
            )
        }
    }
}