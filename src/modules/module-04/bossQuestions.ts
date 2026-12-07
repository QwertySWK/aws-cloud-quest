import type { BossQuestion } from '../../types/course';

export const MODULE_4_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm4-boss-1',
    sectionRef: 'Section 4.1',
    scenarioTh:
      'บริษัทเช่าเครื่อง Amazon EC2 เพื่อรันเว็บแอปพลิเคชันและกำลังแบ่งหน้าที่ด้านความปลอดภัยระหว่างทีมของบริษัทกับ AWS',
    questionTh: 'ตาม Shared Responsibility Model ข้อใดเป็นหน้าที่ของ AWS?',
    options: [
      'การอัปเดตแพตช์ Guest OS บนเครื่อง EC2',
      'การรักษาความปลอดภัยทางกายภาพของห้อง Data Center และฮาร์ดแวร์',
      'การตั้งค่าสิทธิ์ IAM Users และการเปิด MFA',
      'การเข้ารหัสข้อมูลลูกค้าก่อนอัปโหลดขึ้น S3',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS รับผิดชอบ Security OF the Cloud ได้แก่ ความปลอดภัยทางกายภาพของ Data Center, Hardware, Network และ Hypervisor ส่วน Guest OS, IAM และข้อมูลเป็นหน้าที่ของลูกค้า',
    relatedTermIds: ['shared-responsibility'],
  },
  {
    id: 'm4-boss-2',
    sectionRef: 'Section 4.2',
    scenarioTh:
      'ฟังก์ชัน AWS Lambda ต้องเขียนข้อมูลลง Amazon DynamoDB โดยไม่ต้องการเก็บ Access Key ถาวรไว้ในตัวแปรสภาพแวดล้อม',
    questionTh: 'ควรกำหนดสิทธิ์ให้ Lambda ด้วยองค์ประกอบ IAM ใด?',
    options: [
      'สร้าง IAM User ใหม่แล้วนำ Access Key ไปใส่ในโค้ด',
      'สร้าง IAM Role ที่มีสิทธิ์เฉพาะตารางเป้าหมายแล้วแนบให้ Lambda',
      'เพิ่มฟังก์ชัน Lambda เข้าไปใน IAM Group ของทีมนักพัฒนา',
      'เปิดใช้สิทธิ์ Root User Access Key เพื่อความรวดเร็ว',
    ],
    correctIndex: 1,
    explanationTh:
      'IAM Role มอบสิทธิ์ชั่วคราวให้กับบริการ AWS อย่าง Lambda หรือ EC2 ได้อย่างปลอดภัยโดยไม่ต้องฝัง Access Key ถาวร และยึดหลัก Least Privilege',
    relatedTermIds: ['aws-iam', 'iam-role', 'least-privilege'],
  },
  {
    id: 'm4-boss-3',
    sectionRef: 'Section 4.2',
    scenarioTh:
      'บริษัทมีนักศึกษาฝึกงาน 5 คนที่ต้องการสิทธิ์อ่านไฟล์ S3 เหมือนกันทั้งหมด และต้องให้สิทธิ์เฉพาะเท่าที่จำเป็นต่อการทำงานเท่านั้น',
    questionTh: 'แนวทางจัดการ IAM ที่ดีที่สุดคือข้อใด?',
    options: [
      'แนบ AdministratorAccess Policy ให้ทุกคนเพื่อให้ทำงานไม่ติดขัด',
      'สร้าง IAM User แยกแต่ละคน ใส่ใน IAM Group เดียวกัน และแนบ Policy สิทธิ์อ่านเท่านั้น',
      'สร้าง IAM User กลาง 1 บัญชีพร้อมรหัสผ่านเดียวให้ทั้ง 5 คนใช้ร่วมกัน',
      'ตั้งค่า Explicit Deny บนทุก Policy เพื่อให้ระบบปลอดภัยสูงสุด',
    ],
    correctIndex: 1,
    explanationTh:
      'ควรสร้าง IAM User แยกแต่ละคน จัดเข้า IAM Group แล้วกำหนดสิทธิ์เท่าที่จำเป็นตามหลัก Principle of Least Privilege',
    relatedTermIds: ['aws-iam', 'least-privilege'],
  },
  {
    id: 'm4-boss-4',
    sectionRef: 'Section 4.3',
    scenarioTh:
      'คุณเพิ่งสร้างบัญชี AWS ใหม่เสร็จและต้องการป้องกันบัญชี Root User ไม่ให้ถูกแฮกได้ง่าย',
    questionTh: 'ข้อใดคือแนวทางปฏิบัติที่สำคัญที่สุดสำหรับ Root User?',
    options: [
      'เปิดใช้งาน MFA และไม่ใช้ Root User ในการทำงานประจำวัน',
      'สร้าง Access Key ของ Root User แล้วแชร์ให้ทีม Dev ใช้งาน',
      'เปลี่ยนชื่อบัญชี Root User เป็น IAM Group เพื่อแจกสิทธิ์ให้ทีม',
      'ใช้ Root User สร้างและจัดการเครื่อง EC2 ทุกวันเพื่อลดจำนวนบัญชี',
    ],
    correctIndex: 0,
    explanationTh:
      'AWS แนะนำให้เปิด MFA ให้ Root User ทันทีและหยุดใช้ Root User ทำงานประจำวัน โดยเปลี่ยนไปใช้ IAM User แทน',
    relatedTermIds: ['mfa', 'aws-iam'],
  },
  {
    id: 'm4-boss-5',
    sectionRef: 'Section 4.4',
    scenarioTh:
      'เมื่อคืนมีการลบเครื่อง EC2 สำคัญในบัญชีบริษัท หัวหน้าทีมต้องการตรวจสอบประวัติย้อนหลังว่าใครเป็นคนสั่งลบและสั่งมาจาก IP ใด',
    questionTh: 'ควรเข้าไปตรวจสอบประวัติ API Audit Log ที่บริการใด?',
    options: ['AWS Shield', 'AWS CloudTrail', 'AWS Artifact', 'AWS KMS'],
    correctIndex: 1,
    explanationTh:
      'AWS CloudTrail บันทึกประวัติการเรียก API และกิจกรรมทั้งหมดในบัญชี AWS ทำให้ตรวจสอบได้ทันทีว่าใครทำอะไรเมื่อไร',
    relatedTermIds: ['aws-cloudtrail'],
  },
  {
    id: 'm4-boss-6',
    sectionRef: 'Section 4.4',
    scenarioTh:
      'เว็บอีคอมเมิร์ซต้องการป้องกันการโจมตี 2 แบบคือ การยิง Traffic ปลอมแบบ DDoS และการเจาะระบบด้วย SQL Injection',
    questionTh: 'คู่บริการใดของ AWS ที่ออกแบบมารับมือภัยคุกคามทั้งสองนี้?',
    options: [
      'AWS Shield สำหรับ DDoS และ AWS WAF สำหรับ SQL Injection',
      'AWS WAF สำหรับ DDoS และ AWS CloudTrail สำหรับ SQL Injection',
      'AWS KMS สำหรับ DDoS และ AWS Config สำหรับ SQL Injection',
      'AWS Artifact สำหรับ DDoS และ AWS IAM สำหรับ SQL Injection',
    ],
    correctIndex: 0,
    explanationTh:
      'AWS Shield ป้องกันการโจมตีแบบ DDoS ส่วน AWS WAF (Web Application Firewall) ช่วยกรองการโจมตีระดับเว็บอย่าง SQL Injection และ XSS',
    relatedTermIds: ['aws-shield', 'aws-waf'],
  },
  {
    id: 'm4-boss-7',
    sectionRef: 'Section 4.5',
    scenarioTh:
      'ทีมความปลอดภัยต้องการสร้างและหมุนเวียนกุญแจเข้ารหัส (Key Rotation) จากศูนย์กลางเพื่อปกป้องข้อมูลใน Amazon EBS และ RDS',
    questionTh: 'บริการใดของ AWS ที่รับผิดชอบงานด้านนี้?',
    options: ['AWS KMS', 'AWS WAF', 'AWS CloudTrail', 'AWS Config'],
    correctIndex: 0,
    explanationTh:
      'AWS KMS (Key Management Service) ใช้สร้าง จัดการ และหมุนเวียนกุญแจเข้ารหัสสำหรับ Encryption at Rest บนบริการต่างๆ ของ AWS',
    relatedTermIds: ['aws-kms'],
  },
  {
    id: 'm4-boss-8',
    sectionRef: 'Section 4.6',
    scenarioTh:
      'ฝ่ายตรวจสอบภายในต้องการให้ระบบติดตามประวัติการเปลี่ยนแปลงค่าตั้งค่าของ S3 และ Security Group อัตโนมัติ พร้อมแจ้งเตือนหากผิดกฎ Compliance',
    questionTh: 'ควรเลือกใช้บริการใดของ AWS?',
    options: ['AWS Artifact', 'AWS Config', 'AWS Shield', 'AWS KMS'],
    correctIndex: 1,
    explanationTh:
      'AWS Config บันทึกประวัติการเปลี่ยนแปลงค่าตั้งค่าทรัพยากร AWS และตรวจเช็กความสอดคล้องกับกฎ Compliance อัตโนมัติ ส่วน AWS Artifact ใช้ดาวน์โหลดเอกสารใบรับรองของ AWS',
    relatedTermIds: ['aws-config', 'aws-artifact'],
  },
  {
    id: 'm4-boss-9',
    sectionRef: 'Section 4.1',
    scenarioTh:
      'องค์กรย้ายเว็บแอปพลิเคชันมารันบน Amazon EC2 และกำลังทำรายการแบ่งความรับผิดชอบด้านความปลอดภัยตาม Shared Responsibility Model',
    questionTh: 'ข้อใดเป็นความรับผิดชอบของลูกค้าโดยตรง?',
    options: [
      'การควบคุมสิทธิ์เข้า-ออกห้อง Data Center ของ AWS',
      'การอัปเดตแพตช์ Hypervisor และเครือข่ายหลักของ AWS',
      'การตั้งค่า Security Groups และอัปเดตแพตช์ Guest OS บน EC2',
      'การทำลายฮาร์ดดิสก์เก่าที่ปลดระวางในศูนย์ข้อมูล',
    ],
    correctIndex: 2,
    explanationTh:
      'ลูกค้าดูแล Security IN the Cloud ซึ่งรวมถึงการตั้งค่า Firewall หรือ Security Groups การอัปเดตแพตช์ Guest OS บน EC2 และการปกป้องข้อมูลของตนเอง',
    relatedTermIds: ['shared-responsibility'],
  },
  {
    id: 'm4-boss-10',
    sectionRef: 'Section 4.3',
    scenarioTh:
      'ทีมความปลอดภัยต้องการบังคับให้พนักงานทุกคนกรอกรหัส OTP 6 หลักจากแอป Authenticator เพิ่มเติมนอกเหนือจากรหัสผ่านก่อนเข้า AWS Management Console',
    questionTh: 'มาตรการยืนยันตัวตนนี้คือข้อใด?',
    options: [
      'Multi-Factor Authentication',
      'IAM Password Policy',
      'IAM Role Assumption',
      'AWS Key Management Service',
    ],
    correctIndex: 0,
    explanationTh:
      'Multi-Factor Authentication หรือ MFA เพิ่มชั้นการยืนยันตัวตนอีกขั้นนอกเหนือจากรหัสผ่าน ช่วยป้องกันการเข้าถึงบัญชีแม้รหัสผ่านจะรั่วไหล',
    relatedTermIds: ['mfa', 'aws-iam'],
  },
  {
    id: 'm4-boss-11',
    sectionRef: 'Section 4.5',
    scenarioTh:
      'แอปธนาคารออนไลน์ต้องการป้องกันไม่ให้ข้อมูลบัญชีลูกค้าถูกดักอ่านระหว่างที่กำลังรับ-ส่งผ่านอินเทอร์เน็ตระหว่างเบราว์เซอร์กับเซิร์ฟเวอร์บน AWS',
    questionTh: 'ควรใช้แนวทางปกป้องข้อมูลแบบใด?',
    options: [
      'Encryption in Transit ด้วย HTTPS และ TLS',
      'Encryption at Rest ด้วย AWS KMS',
      'การเปิดบันทึกประวัติ API ด้วย AWS CloudTrail',
      'การกำหนดสิทธิ์ด้วย IAM Group Policy',
    ],
    correctIndex: 0,
    explanationTh:
      'Encryption in Transit ด้วยโปรโตคอล HTTPS และ TLS ช่วยเข้ารหัสข้อมูลระหว่างการรับ-ส่งผ่านเครือข่าย ส่วน AWS KMS เน้นการจัดการกุญแจสำหรับ Encryption at Rest',
    relatedTermIds: ['aws-kms', 'shared-responsibility'],
  },
  {
    id: 'm4-boss-12',
    sectionRef: 'Section 4.6',
    scenarioTh:
      'ผู้ตรวจสอบมาตรฐานภายนอกขอเอกสารใบรับรอง ISO 27001 และรายงาน SOC 2 ของ AWS เพื่อยืนยันความปลอดภัยของโครงสร้างพื้นฐานคลาวด์',
    questionTh: 'ควรเข้าไปดาวน์โหลดเอกสารเหล่านี้จากบริการใดของ AWS?',
    options: [
      'AWS Config',
      'AWS Artifact',
      'AWS CloudTrail',
      'AWS Trusted Advisor',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS Artifact เป็นพอร์ทัลแบบ Self-service สำหรับดาวน์โหลดเอกสารใบรับรองและรายงาน Compliance ของ AWS เช่น ISO 27001, SOC และ PCI-DSS ได้ทันที',
    relatedTermIds: ['aws-artifact', 'aws-config'],
  },
];
