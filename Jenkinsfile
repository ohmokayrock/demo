pipeline {
    agent {
        docker {
            // Match the Playwright version in package-lock.json.
            image 'mcr.microsoft.com/playwright:v1.63.0-noble'
            args '--init --ipc=host'
        }
    }
    environment {
        CI = 'true'
        HEADLESS = 'true'
        PLAYWRIGHT_HTML_OPEN = 'never'
    }
    stages {
        stage('Install dependencies') {
            steps {
                dir('playwright-report') { deleteDir() }
                dir('test-results') { deleteDir() }
                sh 'node --version'
                sh 'npm --version'
                sh 'npm ci'
            }
        }

        stage('Run backend and frontend tests') {
            steps {
                // One invocation produces a combined HTML report.
                sh 'npx playwright test --project=backend --project=frontend-chrome'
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
