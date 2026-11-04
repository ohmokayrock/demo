# Playwright Automation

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
