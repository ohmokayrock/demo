Network - sub net ที่เป็น router เพื่อให้ access เข้ามาได้ จะมี public subnet กับ private subnet 
hardware - เป็นเครื่อง VPC ที่ใช้ ในการรัน pipline
software - jenkins หรือ app อื่น ๆ  ถูก install ไว้ใน VPC 

flow 
![alt text](flow.png)

- Create Net work
![alt text](vpc-main.png)
click create VPC
![alt text](create-vpc.png)
![alt text](after-create-vpc.png)
Create subnet
![alt text](create-subnet.png)
public subnet 
![alt text](public-subnet.png)
private subnet
![alt text](private-subnet.png)
![alt text](subnet-success.png)
Internet Gateway
![alt text](create-intergateway.png)
![alt text](name-gateway.png)
create internet Gateway
![alt text](internet-gateway-success-full.png)
attach vpc
![alt text](create-attach-vpc.png)
![alt text](attach-vpc-success.png)
create route table
![alt text](create-route-table.png)
![alt text](create-route-table-success.png)
![alt text](subnet-associations.png)
![alt text](subnet-associations-public.png)
![alt text](subnet-associations-public-success.png)
Edit route table
![alt text](edit-route-table.png)
![alt text](edit-route-input.png)
![alt text](success-create-route.png)

- Create EC2
![alt text](ec2-main.png)
launch instance
![alt text](launch-instance.png)

![alt text](launch-instance-step1.png)
![alt text](launch-instance-step2.png)
![alt text](launch-instance-step3.png)
click connect 
![alt text](connect-ip.png)
test linux 
![alt text](create-linux.png)

