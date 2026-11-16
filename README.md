# Playwright Automation

ดูภาพรวมโฟลเดอร์ หน้าที่ของไฟล์ และแนวทางเพิ่ม test ได้ใน [โครงสร้างโปรเจกต์](STRUCTURE.md)

ดูวิธีตั้งค่า Jenkins, Credentials และรัน CI ได้ใน [JENKINS.md](JENKINS.md)

## GitHub Actions

Workflow อยู่ที่ [.github/workflows/githubAction.yaml](.github/workflows/githubAction.yaml)
รันเมื่อ push เข้า `main` หรือ `master` และกดรันเองผ่าน **Actions → Playwright tests → Run workflow** ได้

ก่อนรัน ไปที่ **Settings → Secrets and variables → Actions → New repository secret** แล้วเพิ่ม:

| Secret | ค่า |
| --- | --- |
| `PLAYWRIGHT_BACKEND_CONFIG` | เนื้อหาทั้งไฟล์ `config/config-backend.yaml` |
| `PLAYWRIGHT_FRONTEND_CONFIG` | เนื้อหาทั้งไฟล์ `config/config-frontend.yaml` |

ใช้เนื้อหา YAML จริง ไม่ใช่ path ของไฟล์ ทั้งสอง job ต้องใช้ config ทั้งคู่ตาม Playwright config ปัจจุบัน
GitHub-hosted runner ต้องเข้าถึง URL ที่ระบุใน config ได้ หากเป็นระบบภายในต้องเตรียมการเชื่อมต่อเครือข่ายหรือเปลี่ยนไปใช้ self-hosted runner

Workflow ติดตั้ง Node.js 24 และ dependencies ด้วย `npm ci` และติดตั้ง Chromium พร้อม system dependencies สำหรับ frontend
รันสอง job แยกกัน โดยไม่ยกเลิกอีก job เมื่อ test ชุดหนึ่งล้มเหลว:

```bash
npm run test:all:frontend:chrome
npm run test:all:backend:chrome
```

`test:all:backend:chrome` เป็น alias ของ backend project เดิม ซึ่งทดสอบ API และไม่ได้เปิด browser
คำสั่ง `test:all:backend` เดิมยังใช้ได้

ดู log ได้ในหน้า Actions ของแต่ละ run และดาวน์โหลดรายงานจาก **Artifacts**:
`playwright-results-frontend` และ `playwright-results-backend` เก็บไว้ 14 วัน
แต่ละ artifact มี `playwright-report/` และ `test-results/` ตามไฟล์ที่ test สร้าง
หลังแตกไฟล์ เปิดรายงานด้วย `npx playwright show-report path/to/playwright-report`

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
