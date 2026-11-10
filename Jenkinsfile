
pipeline {
    agent any

    tools {
        nodejs 'node-24'
    }

    environment {
        HEADLESS = 'true'
        PLAYWRIGHT_HTML_OPEN = 'never'
    }

    stages {
        stage('Install dependencies') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'npm ci'
                sh 'npx playwright install chromium'
            }
        }
        stage('Run backend tests') {
            steps {
                withCredentials([
                    file(
                        credentialsId: 'playwright-backend-config',
                        variable: 'BACKEND_CONFIG'
                    )
                ]) {
                    sh '''
                        mkdir -p config
                        cp "$BACKEND_CONFIG" config/config-backend.yaml
                        npm run test:all:backend
                    '''
                }
            }
            post {
                always {
                    sh 'rm -f config/config-backend.yaml'
                }
            }
        }
        stage('Run frontend tests') {
            steps {
                withCredentials([
                    file(
                        credentialsId: 'playwright-frontend-config',
                        variable: 'FRONTEND_CONFIG'
                    )
                ]) {
                    sh '''
                        mkdir -p config
                        cp "$FRONTEND_CONFIG" config/config-frontend.yaml
                        npm run test:all:frontend:chrome
                    '''
                }
            }
            post {
                always {
                    sh 'rm -f config/config-frontend.yaml'
                }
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
