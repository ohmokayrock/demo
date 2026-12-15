1. เปิด PowerShell แบบ Run as Administrator แล้วรันคำสั่งนี้ 
```install git lab runner ```
- 1.1
```New-Item -ItemType Directory -Force -Path "D:\gitlab-runner"```
- 1.2
Invoke-WebRequest `
  -Uri "https://s3.dualstack.us-east-1.amazonaws.com/gitlab-runner-downloads/latest/binaries/gitlab-runner-windows-amd64.exe" `
  -OutFile "D:\gitlab-runner\gitlab-runner.exe"

- 1.3 
```cd D:\Tools\gitlab-runner```
- 1.4
```.\gitlab-runner.exe --version```

![alt text](install-gitlab-runner.png)

2. สร้าง runner ใน git lab
![alt text](create-new-runner.png) 
![alt text](create-new-runner2.png)
![alt text](create-new-runner3.png)
- หลังจากนั้นมันจะมี token step ให้เราต้อง copy มาไว้ใน power shell addministrator
![alt text](create-new-runner5.png)
- copy to cmd (admin mode)
![alt text](create-new-runner4.png)
![alt text](create-new-runner6.png)

คำสั่ง
- 2.1 
```
cd D:\Tools\gitlab-runner
.\gitlab-runner.exe register
```
- 2.2
```Enter the GitLab instance URL:```
[https://gitlab.com]:
- พิมพ์ https://gitlab.com
- 2.3
```Enter the runner authentication token: glrt-FZIg4Qzb3kyallLgSObgtWM6MQpvOjEKcDoxZ3QxN3oKdDozCnU6cWMyZXAc.01.1o01t6o5g```
- พิมพ์ token ของ git lab
- 2.4
```Enter a name for the runner:```
- พิมพ์ my-windows-runner
- 2.5
```Enter an executor:```
- พิมพ์ shell
- 2.6
```Runner registered successfully.```
- 2.7
```notepad D:\Tools\gitlab-runner\config.toml```

- value note pad เปลี่ยนจาก pws เป็น powershell
```
concurrent = 1
check_interval = 0
shutdown_timeout = 0

[session_server]
  session_timeout = 1800

[[runners]]
  name = "my-windows-runner"
  url = "https://gitlab.com"
  id = 59269240
  token = "glrt-FZIg4Qzb3kyallLgSObgtWM6MQpvOjEKcDoxZ3QxN3oKdDozCnU6cWMyZXAc.01.1o01t6o5g"
  token_obtained_at = 2026-11-16T03:28:26Z
  token_expires_at = 0001-01-01T00:00:00Z
  executor = "shell"
  shell = "powershell"
  [runners.cache]
    MaxUploadedArchiveSize = 0
    [runners.cache.s3]
      AssumeRoleMaxConcurrency = 0
    [runners.cache.gcs]
    [runners.cache.azure]
```

![alt text](run-gitlab.png)

- check git
```Test-Path "C:\Program Files\Git\cmd\git.exe"```

- คำสั่งนี้มีจุดประสงค์เดียวคือ เพิ่ม Git เข้า Environment Variable PATH ของ Windows เพื่อให้ PowerShell และ GitLab Runner สามารถเรียกใช้คำสั่ง git ได้
```
$gitPath = "C:\Program Files\Git\cmd"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")

if (($userPath -split ';') -notcontains $gitPath) {
    [Environment]::SetEnvironmentVariable("Path", "$userPath;$gitPath", "User")
}

$env:Path += ";$gitPath"
git --version
```

3. Add Variable 
![alt text](setting-variable.png)

- add-variable

![alt text](add-variable-backend.png)
![alt text](add-success.png)

- ทุกครั้งที่อยากจะรัน ต้องใช้ command นี้ในการเปิด 
```cd D:\Tools\gitlab-runner
.\gitlab-runner.exe run```

4. หากอยากตั้งเวลา build > pipeline schedule 
![alt text](schedule.png)