# Playwright Automation

ดูภาพรวมโฟลเดอร์ หน้าที่ของไฟล์ และแนวทางเพิ่ม test ได้ใน [โครงสร้างโปรเจกต์](STRUCTURE.md)

ดูวิธีตั้งค่า Jenkins, Credentials และรัน CI ได้ใน [JENKINS.md](JENKINS.md)

## การติดตั้ง

หลังจาก clone โปรเจกต์หรือย้ายไปรันบนเครื่องใหม่ ให้ติดตั้ง dependencies:

```bash
npm install
```

จากนั้นติดตั้ง Chromium สำหรับ Playwright:

```bash
npx playwright install chromium
```

## การรัน Test

คำสั่งสำหรับรัน test ถูกกำหนดไว้ใน `package.json`

รัน Backend test:

```bash
npm run test:all:backend
```

รัน Frontend test ด้วย Chromium:

```bash
npm run test:all:frontend:chrome
```

รันแบบ Headless:

```bash
npm run test:headless
```

## การรันด้วย Docker

Dockerfile นี้ใช้รัน Playwright tests ทั้ง backend และ frontend (Chromium)
แบบ headless โดยค่าเริ่มต้นจะรันทั้งสอง project ใน container เดียวและจบการทำงานเมื่อทดสอบเสร็จ

เตรียม `config/config-backend.yaml` และ `config/config-frontend.yaml` ให้ตรงกับระบบที่ต้องการทดสอบ
ต้องมีทั้งสองไฟล์แม้เลือกทดสอบเพียง project เดียว เพราะ Playwright config โหลดทั้งคู่
ตรวจสอบ `folder.services.name` ให้ตรงกับโฟลเดอร์ใน `src/backend/services` และ `src/frontend/services`
ไฟล์ `*.example.yaml` เป็นแนวทางและต้องปรับให้ตรงกับ test ปัจจุบันก่อนใช้
ไฟล์ config จริงจะถูก mount ตอนรัน ไม่ถูกบรรจุใน image

Build image (ต้องมี Docker ที่รองรับ Linux containers):

```bash
docker build -t playwright-automate .
```

สร้างโฟลเดอร์เก็บผลลัพธ์ก่อนรันครั้งแรก:

```powershell
New-Item -ItemType Directory -Force playwright-report, test-results | Out-Null
```

รันทั้ง backend และ frontend (คำสั่งสำหรับ PowerShell):

```powershell
docker run --rm --init --ipc=host --mount "type=bind,source=$($PWD.Path)/config,target=/app/config,readonly" --mount "type=bind,source=$($PWD.Path)/playwright-report,target=/app/playwright-report" --mount "type=bind,source=$($PWD.Path)/test-results,target=/app/test-results" playwright-automate
```

หากใช้ Bash ให้แทน `$($PWD.Path)` ในคำสั่งด้วย `$(pwd)` และสร้างโฟลเดอร์ด้วย `mkdir -p playwright-report test-results`

เลือกเฉพาะ backend โดยเติมท้ายคำสั่ง `docker run` หลังชื่อ image:

```text
npx playwright test --project=backend
```

เลือกเฉพาะ frontend:

```text
npx playwright test --project=frontend-chrome
```

ผล HTML report และ trace จะอยู่ใน `playwright-report` และ `test-results` บนเครื่อง
เปิด report ด้วย `npx playwright show-report playwright-report`
หาก test บันทึก screenshot ไว้ที่ path อื่น ให้ mount โฟลเดอร์นั้นเพิ่มเติมเพื่อเก็บไฟล์หลัง container จบ
URL ของระบบที่ทดสอบต้องเข้าถึงได้จาก container; สำหรับระบบบนเครื่องเดียวกันผ่าน Docker Desktop ให้ใช้ `host.docker.internal` แทน `localhost`
