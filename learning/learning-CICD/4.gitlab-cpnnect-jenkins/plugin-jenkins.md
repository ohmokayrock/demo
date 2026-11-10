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