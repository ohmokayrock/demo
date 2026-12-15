- เช็ค URL ว่าตรงกันมั้ย ต้องตรงกัน
![alt text](system.png)

- Click new item 
![alt text](create-new-item.png)

- Script pipeline
pipeline {
    agent any

    stages {
        stage('Hello') {
            steps {
                echo 'Hello World'
            }
        }
        
        stage('From') {
            steps {
                echo 'From'
            }
        }
        
        stage('Jenkins') {
            steps {
                echo 'Jenkins'
            }
        }
    }
}

- แยก slave 

pipeline {
    agent none

    stages {
        stage('Hello') {
            agent { label 'agent-1' }
            steps {
                echo 'Hello World'
            }
        }

        stage('From') {
            agent { label 'agent-2' }
            steps {
                echo 'From'
            }
        }

        stage('Jenkins') {
            agent { label 'agent-3' }
            steps {
                echo 'Jenkins'
            }
        }
    }
}


- pararel
pipeline {
    agent none

    stages {
        stage('Parallel Tests') {
            parallel {
                stage('Hello') {
                    agent { label 'agent-1' }
                    steps {
                        echo 'Hello World'
                    }
                }

                stage('From') {
                    agent { label 'agent-2' }
                    steps {
                        echo 'From'
                    }
                }

                stage('Jenkins') {
                    agent { label 'agent-3' }
                    steps {
                        echo 'Jenkins'
                    }
                }
            }
        }
    }
}


![alt text](pipeline.png)
![alt text](success-create-new-item.png)
- สามารถคลิก config เพื่อ เปลี่ยนได้