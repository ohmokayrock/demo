# โครงสร้างโปรเจกต์

โปรเจกต์นี้ใช้ TypeScript และ Playwright สำหรับทดสอบ API ฝั่ง backend
และทดสอบการใช้งานเว็บฝั่ง frontend โดยแยก test ตาม service
โฟลเดอร์ `backend` และ `frontend` ในโปรเจกต์นี้เป็นโค้ดทดสอบ ไม่ใช่ตัว application server

## ภาพรวม

```text
.
├── config/                         # ตั้งค่าระบบและบริการที่ต้องการทดสอบ
│   ├── config-backend.example.yaml
│   ├── config-backend.yaml          # config จริง ไม่เก็บใน Git
│   ├── config-frontend.example.yaml
│   └── config-frontend.yaml         # config จริง ไม่เก็บใน Git
├── core/                           # โค้ดส่วนกลางสำหรับ test หลาย service
│   ├── required-types/              # Zod schema สำหรับตรวจข้อมูล request
│   ├── types/                       # TypeScript types ของข้อมูล API
│   └── utils/                       # ตัวช่วยเรียก API, โหลด test case และจับภาพ
├── src/
│   ├── backend/
│   │   └── services/
│   │       ├── auth/                # ทดสอบการขอ token
│   │       └── customer/            # ทดสอบการเพิ่มและเรียกดู customer
│   └── frontend/
│       └── services/
│           └── login/               # ทดสอบขั้นตอน login ผ่านหน้าเว็บ
├── learning/                       # เอกสารและตัวอย่างสำหรับเรียนรู้
├── playwright-report/              # HTML report ที่สร้างจากการรัน test
├── test-results/                   # ผลทดสอบ เช่น trace และ screenshot
├── .dockerignore                   # รายการไฟล์ที่ไม่ส่งเข้า Docker build
├── .gitignore                      # รายการไฟล์ที่ไม่เก็บใน Git
├── Dockerfile                      # สร้าง image สำหรับรัน test ทั้งสองฝั่ง
├── Jenkinsfile                     # Pipeline สำหรับรัน test และเก็บผลใน Jenkins
├── JENKINS.md                      # วิธีตั้งค่า Jenkins agent, job และ credentials
├── package.json                    # dependencies และคำสั่ง npm
├── package-lock.json               # เวอร์ชัน dependencies สำหรับ npm ci
├── playwright.config.ts            # โหลด config และสร้าง Playwright projects
├── tsconfig.json                   # ตั้งค่า TypeScript
├── README.md                       # วิธีติดตั้งและรัน test
└── STRUCTURE.md                    # เอกสารโครงสร้างโปรเจกต์
```

`node_modules/`, `playwright-report/` และ `test-results/` เป็น dependencies หรือผลลัพธ์ที่สร้างขึ้น
จึงไม่เก็บใน Git ส่วน `learning/` ใช้เก็บความรู้ประกอบและไม่ได้ถูกคัดลอกเข้า Docker image

## Backend tests

ตัวอย่างโครงสร้างของ service `customer`:

```text
src/backend/services/customer/
├── api/
│   ├── get-customer/
│   │   ├── get-customer.spec.ts
│   │   ├── check-response.ts
│   │   └── testcase/
│   │       ├── positive/
│   │       │   └── TS_GET_CUSTOMER_001.ts
│   │       └── negative/
│   │           └── TS_GET_CUSTOMER_002.ts
│   └── post-customer/
│       ├── post-user.spec.ts
│       ├── check-response.ts
│       └── testcase/
│           └── positive/
│               └── TS_ADD_CUSTOMER_001.ts
└── shared/
    ├── test-context.ts
    ├── type.ts
    └── utilsForCustomer.ts
```

| ไฟล์หรือโฟลเดอร์ | หน้าที่ |
| --- | --- |
| `api/<ชื่อ API>/` | รวม test ของแต่ละ API |
| `*.spec.ts` | ประกาศ test, เตรียมข้อมูล, เรียก API และตรวจผล |
| `check-response.ts` | ฟังก์ชันตรวจ response ของ API นั้น |
| `testcase/positive/` | ข้อมูลกรณีที่คาดว่าจะทำงานสำเร็จ |
| `testcase/negative/` | ข้อมูลกรณีที่คาดว่าจะถูกปฏิเสธหรือเกิดข้อผิดพลาด |
| `shared/test-context.ts` | อ่าน config และเตรียม URL, ชื่อ API และ path ของ test case |
| `shared/type.ts` | types ที่ใช้ภายใน service |
| `shared/utilsForCustomer.ts` | ตัวช่วยเฉพาะของ service |

ไฟล์ test case แยกข้อมูล request และผลที่คาดหวังออกจากตัว runner
โดย `core/utils/load-ts.ts` โหลดค่า `default export` ซึ่งเป็นข้อมูลหรือฟังก์ชันที่คืนข้อมูลได้
ตัวอย่าง customer tests ขอ token ผ่าน `core/utils/session-managment.ts` ก่อนเรียก API ที่ต้องใช้สิทธิ์

## Frontend tests

```text
src/frontend/services/login/
├── all-menu/
│   ├── core-menu.ts
│   ├── login-page.ts
│   └── after-login-page.ts
├── run-test/
│   ├── login-page.spec.ts
│   └── testcase.ts
└── shared/
    ├── test-context.ts
    ├── type.ts
    └── utilsForLogin.ts
```

| ไฟล์หรือโฟลเดอร์ | หน้าที่ |
| --- | --- |
| `all-menu/` | ฟังก์ชันสำหรับทำงานกับหน้าเว็บ เช่น กรอกข้อมูลและกด login |
| `run-test/testcase.ts` | กำหนด business case และลำดับ `step1`, `step2` |
| `run-test/login-page.spec.ts` | สร้าง Playwright tests จาก business case แล้วเรียกแต่ละ step |
| `shared/test-context.ts` | อ่าน URL, ผู้ใช้งาน และค่าที่ใช้กับ test จาก config |
| `shared/type.ts` | types ของข้อมูลที่ใช้ใน flow |
| `shared/utilsForLogin.ts` | ตัวช่วยเฉพาะ flow เช่น จัดชื่อไฟล์ screenshot |

เมื่อรัน login test ตัว runner จะเปิด URL แล้วเรียกฟังก์ชันตามลำดับใน `testcase.ts`
โดยใช้ฟังก์ชันจาก `all-menu/` และตัวช่วยจาก `core/utils/`
ปัจจุบัน login case กำหนดให้บันทึก screenshot ไว้ที่ `test-results/screenshots`

## โค้ดส่วนกลาง

| ตำแหน่ง | หน้าที่ |
| --- | --- |
| `core/types/` | กำหนดรูปแบบข้อมูล API ด้วย TypeScript เช่น token และ customer |
| `core/required-types/` | ตรวจข้อมูล request ขณะรันด้วย Zod schema |
| `core/utils/utils.ts` | ตัวช่วยเรียก HTTP API, ตรวจฟิลด์, จัดวันที่, scroll และจับภาพหน้าจอ |
| `core/utils/load-ts.ts` | โหลด test case จากไฟล์ TypeScript |
| `core/utils/session-managment.ts` | ตัวช่วยขอ token สำหรับใช้เรียก API |

ใช้ `core/` สำหรับโค้ดที่หลาย service ใช้ร่วมกัน และใช้ `shared/` ภายในแต่ละ service
สำหรับโค้ดที่ผูกกับ service นั้น

## Config เชื่อมกับ test อย่างไร

1. `playwright.config.ts` อ่าน `config/config-backend.yaml` และ `config/config-frontend.yaml`
2. แปลงข้อมูลเป็น environment variables ชื่อ `BACKEND_CONFIG` และ `FRONTEND_CONFIG`
3. อ่าน `folder` ใน YAML เพื่อสร้าง pattern สำหรับค้นหาไฟล์ `*.spec.ts`
4. สร้าง project ชื่อ `backend` และ `frontend-chrome`
5. `shared/test-context.ts` ของแต่ละ service อ่านข้อมูล config เพื่อใช้ใน test

ตัวอย่างส่วนเลือก service ใน config ฝั่ง backend:

```yaml
folder:
  services:
    name:
      - auth
      - customer
```

ตัวอย่างฝั่ง frontend:

```yaml
folder:
  services:
    name:
      - login
```

ชื่อเหล่านี้จะประกอบเป็น path เช่น `src/backend/services/customer/**/*.spec.ts`
ตัวอย่างด้านบนเป็นเพียงส่วนเลือก service; config จริงยังต้องมี URL และข้อมูลที่ test อ้างอิงครบ
ไฟล์ `*.example.yaml` ต้องปรับให้ตรงกับ services ปัจจุบันก่อนใช้งาน
ทั้งสองไฟล์ config ต้องมีอยู่ แม้สั่งรันเพียง project เดียว เพราะถูกโหลดพร้อมกันตอนเริ่มต้น

ตัวแปรที่ใช้เลือกการรันเพิ่มเติม:

| ตัวแปร | การทำงาน |
| --- | --- |
| `HEADLESS` | เมื่อมีค่าที่ไม่ใช่ข้อความว่าง จะเปิดโหมด headless ตาม logic ปัจจุบัน รวมถึงค่า `false` |
| `BROWSER` | กรอง browser ตามชื่อ ปัจจุบันเปิดใช้งานเฉพาะ `chrome` |
| `REPORT_SERVICES` | แทนรายการชื่อ service ที่ใช้ค้นหา test โดยคั่นชื่อด้วย comma |
| `CI` | เมื่อมีค่าที่ไม่ใช่ข้อความว่าง จะห้าม `test.only` และ retry สูงสุด 2 ครั้ง |

## แนวทางเพิ่ม test

### เพิ่ม Backend API

1. เพิ่มโฟลเดอร์ใน `src/backend/services/<service>/api/<api>/`
2. เพิ่ม `*.spec.ts`, `check-response.ts` และข้อมูลใน `testcase/positive/` หรือ `negative/`
3. เพิ่มหรือปรับ types และ schema ใน `core/` ตามข้อมูลที่ต้องใช้
4. ปรับ `shared/test-context.ts` และ YAML ให้มีข้อมูลของ API ใหม่
5. หากเป็น service ใหม่ ให้เพิ่มชื่อใน `folder.services.name` ของ backend config

### เพิ่ม Frontend flow

1. เพิ่มฟังก์ชันทำงานกับหน้าเว็บใน `all-menu/`
2. กำหนด case และลำดับ step ใน `run-test/testcase.ts`
3. เพิ่มหรือปรับ `*.spec.ts` ให้เรียก case และ step ที่ต้องการ
4. หากเป็น service ใหม่ ให้เพิ่มชื่อใน `folder.services.name` ของ frontend config

ตรวจสอบว่า Playwright พบ test โดยไม่เรียก API หรือเปิดเว็บได้ด้วย:

```bash
npx playwright test --list --project=backend --project=frontend-chrome
```

คำสั่งนี้ยังโหลด config และโค้ดประกาศ test จึงต้องเตรียม config ให้ครบก่อนใช้งาน

## Docker และผลลัพธ์

`Dockerfile` ติดตั้ง dependencies ด้วย `npm ci` พร้อม Chromium และ system dependencies
จากนั้นคัดลอกเฉพาะ config ของ TypeScript/Playwright, `core/` และ `src/` เข้า image
ส่วน YAML จริงจะ mount เข้า `/app/config` ตอนรัน

คำสั่งเริ่มต้นรันทั้ง `backend` และ `frontend-chrome` แบบ headless
โดย config ปัจจุบันใช้ worker เดียวและปิด `fullyParallel`
container จะจบการทำงานเมื่อ test เสร็จ ส่วนรายงานจะเก็บไว้บนเครื่องได้ผ่าน bind mount

ดูคำสั่งติดตั้ง, Docker build/run และเปิด HTML report ได้ใน [README.md](README.md)
