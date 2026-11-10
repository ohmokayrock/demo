# รัน Playwright ผ่าน Jenkins

[Jenkinsfile](Jenkinsfile) ใช้ image สำเร็จรูปของ Playwright ที่มี Node.js, browser และแพ็กเกจระบบพร้อมแล้ว
ไม่ต้องใช้ NodeJS tool หรือติดตั้ง Chromium ใน Pipeline และไม่ได้ใช้ Dockerfile ของโปรเจกต์

## เตรียม Jenkins ครั้งแรก

- ติดตั้ง plugin **Docker Pipeline** พร้อม plugins สำหรับ Pipeline และ Git
- Jenkins agent ต้องมี Docker CLI และสิทธิ์ติดต่อ Docker daemon ของ EC2
- หาก Jenkins อยู่ใน container ต้องเชื่อม `/var/run/docker.sock` และเตรียมสิทธิ์ให้ผู้ใช้ Jenkins การมี Docker บน EC2 อย่างเดียวยังไม่พอ
- Docker daemon ต้องเข้าถึง workspace ได้ หาก Jenkins อยู่ใน container ต้องให้ Docker Pipeline ตรวจพบ container และแชร์ workspace ผ่าน volumes ได้
- Agent ต้องเข้าถึง Microsoft Container Registry และ npm registry ส่วน test container ต้องเข้าถึงระบบที่ทดสอบ

Jenkins เปิด Playwright container เพื่อรัน build และหยุดลบเมื่อจบ ใช้ Docker daemon ของ EC2 ตัวเดิม
ไม่ต้องเปิด Docker engine ภายใน Jenkins และไม่ต้องเพิ่ม test container เป็น service ที่เปิดค้างใน Compose

## เวอร์ชัน

ใช้ `mcr.microsoft.com/playwright:v1.63.0-noble` ให้ตรงกับ Playwright `1.63.0` ใน `package-lock.json`
หากอัปเดต Playwright ต้องปรับ image tag ให้ตรงกัน image มี browser แต่ dependencies ของ repo ยังต้องติดตั้งด้วย `npm ci`

## Config ของ test

ก่อนรัน test ต้องมีทั้งสองไฟล์ใน workspace:

```text
config/config-backend.yaml
config/config-frontend.yaml
```

ไฟล์เหล่านี้ไม่อยู่ใน Git ตาม `.gitignore` ปัจจุบัน การ checkout ใหม่อย่างเดียวจึงยังรัน test ไม่ได้
Jenkinsfile แบบสั้นนี้ไม่ได้จัดหา config อัตโนมัติ ต้องเตรียมผ่าน Jenkins เช่น Secret file credentials
หรือ Config File Provider ก่อนเรียก test GitLab credential ใช้ดึงโค้ด ไม่ใช่ config ของ test
อย่า commit config ที่มีรหัสผ่านหรือ token เข้า repository

## ตั้ง job

1. เลือก **Pipeline script from SCM**
2. ตั้ง GitLab URL, branch และ credentials สำหรับ checkout
3. ตั้ง Script Path เป็น `Jenkinsfile`
4. เมื่อเตรียม Docker และ config แล้ว กด **Build Now**

Pipeline จะดึงโค้ด เปิด Playwright container ล้างรายงานเก่า ติดตั้ง dependencies ด้วย `npm ci`
แล้วรัน backend กับ frontend ในคำสั่งเดียวเพื่อให้ได้ HTML report รวม
ตั้ง `CI=true` จึงห้าม `test.only` และ retry ได้สูงสุด 2 ครั้งตาม Playwright config
เมื่อมี test ล้มเหลว build จะล้มเหลวและยังพยายามเก็บรายงานผ่าน `post`

## ดูผล

- **Console Output**: ดูความคืบหน้าและ error
- **Artifacts → playwright-report/**: ดาวน์โหลด HTML report ให้ครบโฟลเดอร์
- **Artifacts → test-results/**: ดาวน์โหลด trace และ screenshot ที่ test สร้าง

เปิดรายงานที่ดาวน์โหลดบนเครื่องด้วย:

```bash
npx playwright show-report path/to/playwright-report
```

Pipeline นี้ยังไม่ได้เผยแพร่ JUnit Test Results หรือเปิด HTML report ผ่านเว็บ Jenkins โดยตรง

## อ้างอิง

- [Playwright บน Jenkins](https://playwright.dev/docs/ci#jenkins)
- [Playwright Docker image](https://playwright.dev/docs/docker)
- [Jenkins Docker Pipeline และ workspace](https://www.jenkins.io/doc/book/pipeline/docker/)
