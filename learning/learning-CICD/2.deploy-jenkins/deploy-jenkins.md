container คือ หน่วยที่บรรจุแอปพลิเคชั่นและทุกสิ่งที่จำเป็นต้องใช้ในการรันแอปพลิเคชันนั้น เช่น lib , dependencies 

ประโยชน์ของ container 
- ขนาดเล้กและเบา มีขนาดเล็กและใช้ทรัพยากรน้อยเมื่อเทียบกับ Virtual Machine 
- การพกพา สามารถรันได้บนแพลตฟอร์มใด ๆ ที่รองรับ container runtime
- สามารถแบ่งย่อย ๆ และทำงานพร้อมกันได้ เหมือนมีคอมหลาย ๆ เครื่อง 

- Install docker in EC2
# Add Docker's official GPG key:
sudo apt-get update
sudo apt-get install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
# Add the repository to Apt sources:
echo \
"deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc]
https://download.docker.com/linux/ubuntu \
$(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin
docker-compose-plugin
sudo systemctl enable docker --now
sudo docker run hello-world
docker version

- Create Dockerfile
FROM jenkins/jenkins:lts-jdk21
# ใช้เป็น User : root เพื่อติดตั้ง package บน OS #
USER root
# Update & Install package #
RUN apt update
RUN apt install fontconfig awscli wget docker.io jq -y
RUN curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
RUN curl -L "https://github.com/docker/compose/releases/download/1.29.2/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
RUN mv kubectl /usr/local/bin/kubectl
RUN chmod +x /usr/local/bin/docker-compose
RUN chmod +x /usr/local/bin/kubectl
RUN usermod -u 1001 jenkins && groupmod -g 1001 jenkins
RUN groupmod -g 988 docker || groupadd -g 988 docker
RUN usermod -aG docker jenkins
# กลับไปใช้ User : jenkins #
USER jenkins

- Create docker-compose.yaml
version: '3.8'
services:
  # ชื่อ service #
  jenkins:
    # ชื่อ container #
    container_name: jenkins
    # เรียก Dockerfile เพื่อ build จาก Path ปัจจุบัน #
    build: .

    # กำหนดชื่อ image container #
    image: jenkins:futureskill

    # Port ที่เปิดให้สำหรับ Jenkins container #
    ports:
      # Port สำหรับเข้าหน้า Jenkins URL #
      - "8080:8080"
      # Port สำหรับให้ Jenkins Agent เข้ามาต่อ #
      - "50000:50000" 

    # Auto start ทุกครั้งเมื่อ Service ไม่ running #
    restart: always

    # Mount Path บนเครื่อง Local Host #
    volumes:
      # Jenkins Volume Data สำหรับเก็บข้อมูลของ Jenkins #
      - jenkins_vol:/var/jenkins_home
      # Mount ไฟล์ docker.sock เพื่อให้ Jenkins รันคำสั่ง docker #
      - /run/docker.sock:/var/run/docker.sock
    # ตั้ง Network สำหรับ Jenkins ใน docker #
    networks:
      - jenkins_network
# Docker Volume #
volumes:
  jenkins_vol:
    driver: local

# กำหนดให้ Network ใน docker เป็น bridge mode #
networks:
  jenkins_network:
    name: jenkins_network
    driver: bridge

- sudo docker compose up -d

- Security group
![alt text](security-group.png)
![alt text](go-to-security-group.png)
Edit inbound rules
![alt text](edit-inbound-rules.png)
![alt text](edit-inbound-rules-param.png)

- open jenkins port 
![alt text](open-instance.png)
![alt text](open-instance-jenkins.png)


- find jenkins password
sudo docker ps 
sudo docker logs {id container}
![alt text](password-jenkins.png)
start jenkins 
![alt text](install-jenkins.png)

![alt text](create-account.png)