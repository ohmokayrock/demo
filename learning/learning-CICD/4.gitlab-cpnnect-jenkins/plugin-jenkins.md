- install git lab
![alt text](gitlab.png)

- Switch to git lab
![alt text](create-new-project.png)
![alt text](input.png)

- Add creddential ก่อนครับ เพื่อทำการ link jenkins with gitlab
![alt text](add-credential.png)
- click global 
![alt text](choose-type.png)
- เลือก username password ตัวแรก ควร set personal token ของฝั่ง gitlab ด้วย แล้วเอามาใช้เป็น password ส่วน username ก็เป็นของ git lab เพราะเราต้องการให้ jenkins access git lab ได้ 
![alt text](input-credentail.png)
![alt text](credentail-success.png)
- เราจะเอา url git lab เชื่อมกับ jenkins 
![alt text](config-gitlab.png)

- ทีนี้ก่อนรัน ต้อง ลง node ก่อนครับ 
![alt text](node.png)
ไปที่ Manage Jenkins → Plugins → Available plugins
ติดตั้ง plugin ชื่อ NodeJS
ไปที่ Manage Jenkins → Tools → NodeJS installations
กด Add NodeJS แล้วตั้ง:- Name: node-24
- เลือก Install automatically
- เลือกเวอร์ชัน Node.js 24.x

ตัวอย่าง jenkins file แบบง่าย 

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
            }
        }

        stage('Install Chromium') {
            steps {
                sh 'npx playwright install chromium'
            }
        }

        stage('Prepare configs') {
            steps {
                withCredentials([
                    file(credentialsId: 'playwright-backend-config', variable: 'BACKEND_CONFIG'),
                    file(credentialsId: 'playwright-frontend-config', variable: 'FRONTEND_CONFIG')
                ]) {
                    sh '''
                        mkdir -p config
                        cp "$BACKEND_CONFIG" config/config-backend.yaml
                        cp "$FRONTEND_CONFIG" config/config-frontend.yaml

                        test -s config/config-backend.yaml
                        test -s config/config-frontend.yaml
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

- หากมีการแก้ DockerFile ให้รัน sudo docker compose up -d --build --force-recreate
หลังจาก run เสร็จแล้วสามารถดู pipeline over view ด้วยครับ 
![alt text](overview-pipeline.png)

- Automatic set web hook git lab
![alt text](webhook1.png)
เอา อันนี้ออก Enable SSL verification
![alt text](webhook2.png)
ฝั่ง jenkins 
![alt text](jenkin-set-trigger.png)
![alt text](jenkin-set-trigger-secret.png)


ตัวอย่างการเก็บ test result 
http://16.176.6.205:8080/job/hello-pipeline/21/artifact  