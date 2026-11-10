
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

        stage('Prepare configs') {
            steps {
                withCredentials([
                    file(
                        credentialsId: 'playwright-backend-config',
                        variable: 'BACKEND_CONFIG'
                    ),
                    file(
                        credentialsId: 'playwright-frontend-config',
                        variable: 'FRONTEND_CONFIG'
                    )
                ]) {
                    sh '''
                        mkdir -p config

                        cp "$BACKEND_CONFIG" config/config-backend.yaml
                        cp "$FRONTEND_CONFIG" config/config-frontend.yaml

                        echo "Checking config files..."
                        test -s config/config-backend.yaml
                        test -s config/config-frontend.yaml

                        echo "Both config files are ready"
                    '''
                }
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

            sh '''
                rm -f config/config-backend.yaml
                rm -f config/config-frontend.yaml
            '''
        }
    }
}
