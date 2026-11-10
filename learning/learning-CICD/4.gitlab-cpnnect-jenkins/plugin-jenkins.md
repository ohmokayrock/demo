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
        // ชื่อต้องตรงกับหน้า node ที่ตั้งไว้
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