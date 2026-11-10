# รัน Playwright ผ่าน Jenkins

ไฟล์ [Jenkinsfile](Jenkinsfile) ใช้ Dockerfile ของโปรเจกต์เพื่อรัน backend และ frontend tests
ค่าเริ่มต้นรันทั้งสอง project แบบ headless และเลือกเฉพาะ project ได้ผ่าน `TEST_SUITE`

## เตรียม Jenkins

1. เตรียม Linux agent ที่มี label `docker`, Git, Docker CLI และสิทธิ์ใช้งาน Docker daemon
2. Docker daemon ต้องใช้งาน Linux containers และเห็น workspace กับไฟล์ credentials ใน path เดียวกับ agent เพราะ pipeline ใช้ bind mount หาก agent อยู่ใน container ต้องจัด volume ให้ path เหล่านี้ตรงกันด้วย
3. ติดตั้ง plugins สำหรับ Pipeline, Git, Credentials Binding และ JUnit โดย pipeline นี้เรียก Docker CLI โดยตรง จึงไม่ต้องใช้ Docker Pipeline plugin หรือ HTML Publisher plugin
4. Agent ต้องเข้าถึง image registry และ npm registry ตอน build ส่วน test container ต้องเข้าถึง URL ของระบบที่ทดสอบ รวมถึงเครือข่ายภายในที่ระบบนั้นใช้

## ตั้งค่า config ด้วย Credentials

ใน Jenkins ไปที่ **Manage Jenkins → Credentials** หรือ Credentials ของ folder ที่เก็บ job
เพิ่ม credentials ชนิด **Secret file** สองรายการ:

| Credentials ID | ไฟล์ที่อัปโหลด |
| --- | --- |
| `playwright-backend-config` | `config-backend.yaml` ที่ตั้งค่าใช้งานจริงแล้ว |
| `playwright-frontend-config` | `config-frontend.yaml` ที่ตั้งค่าใช้งานจริงแล้ว |

ต้องมีทั้งสองไฟล์ แม้เลือกทดสอบเพียง project เดียว เพราะ `playwright.config.ts` โหลดทั้งคู่
ตรวจสอบชื่อ services, URL, credentials และ path ของ test case ให้ตรงกับโค้ดปัจจุบัน
ไฟล์ `*.example.yaml` ใช้เป็นแนวทางและต้องปรับก่อนนำไปใช้งาน

Pipeline mount ไฟล์จาก Credentials เข้า container แบบอ่านอย่างเดียว
โดยไม่คัดลอกเข้า image หรือรวมไว้ใน artifacts หากใช้ Credentials ID อื่นให้แก้ใน `withCredentials` ของ Jenkinsfile

## สร้าง job

1. สร้าง job ชนิด **Pipeline**
2. ในส่วน Pipeline เลือก **Pipeline script from SCM**
3. เลือก Git และตั้ง repository URL, branch และ credentials สำหรับ checkout ตาม repository
4. ตั้ง **Script Path** เป็น `Jenkinsfile`
5. กด **Build Now** สำหรับครั้งแรก เมื่อ Jenkins โหลด Jenkinsfile แล้ว จะมี **Build with Parameters** สำหรับเลือกรอบถัดไป

ใช้ Multibranch Pipeline ได้เช่นกัน โดยให้ Jenkins ค้นหา Jenkinsfile ที่ root ของ repository
หาก agent ใช้ label อื่น ให้แก้ `agent { label 'docker' }` ให้ตรงกับเครื่องที่เตรียมไว้

## เลือกชุดทดสอบ

| `TEST_SUITE` | Project ที่รัน |
| --- | --- |
| `all` | `backend` และ `frontend-chrome` |
| `backend` | `backend` |
| `frontend-chrome` | `frontend-chrome` |

## ขั้นตอนและผลลัพธ์

1. Jenkins checkout repository จาก SCM
2. **Prepare** ตรวจ Docker และล้างรายงานเก่าใน workspace ของ job
3. **Build test image** สร้าง Docker image จาก Dockerfile พร้อม dependencies และ Chromium
4. **Run tests** อ่าน config จาก Credentials และเรียก Playwright ด้วย reporters แบบ line, HTML และ JUnit
5. หลังรัน Jenkins อ่าน JUnit report และเก็บ artifacts แม้ test ล้มเหลว พร้อมลบ container และ tag ของ image ที่สร้างใน build นั้น

Pipeline ตั้ง `CI=true` จึงห้าม `test.only` และ retry test ที่ล้มเหลวสูงสุด 2 ครั้งตาม Playwright config
ใช้ worker เดียวตาม config ปัจจุบัน และจำกัดเวลารวม pipeline ไว้ที่ 90 นาที
เมื่อ Playwright คืน exit code ที่ไม่ใช่ศูนย์ build จะล้มเหลว โดยไม่มีการกลบสถานะด้วย `|| true`

| ผลลัพธ์ | ตำแหน่งใน Jenkins |
| --- | --- |
| สรุป test และประวัติผล | หน้า **Test Result** ของ build จาก `junit-report/results.xml` |
| HTML report | Artifacts: `playwright-report/` |
| Trace และ screenshot ที่ test สร้าง | Artifacts: `test-results/` |

หากต้องการเปิด HTML report บนเครื่อง ให้ดาวน์โหลด artifacts ของ `playwright-report` ให้ครบโฟลเดอร์ แล้วรัน:

```bash
npx playwright show-report playwright-report
```

Pipeline เก็บประวัติสูงสุด 20 builds และเก็บ artifacts ของ 10 builds ล่าสุด
หาก test หยุดก่อนสร้าง JUnit report ให้ตรวจสาเหตุใน console log ของ stage ที่ล้มเหลว

## เอกสารอ้างอิง

- [Jenkins Pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/)
- [การใช้ Credentials ใน Jenkinsfile](https://www.jenkins.io/doc/book/pipeline/jenkinsfile/)
