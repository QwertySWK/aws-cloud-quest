import type { BossQuestion } from '../../types/course';

export const MODULE_4_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm4-boss-1',
    sectionRef: 'Section 4.1',
    scenarioTh:
      'บริษัทเช่าเครื่อง Amazon EC2 รันเว็บและกำลังแบ่งหน้าที่ความปลอดภัยกับ AWS',
    questionTh: 'ตาม Shared Responsibility ข้อใดเป็นหน้าที่ของ AWS?',
    options: [
      'การอัปเดต Patch ให้ Guest OS บนเครื่อง EC2',
      'การรักษาความปลอดภัยทางกายภาพของห้อง Data Center และ Hardware',
      'การตั้งค่าสิทธิ์ IAM Users และการเปิด MFA',
      'การเข้ารหัสข้อมูลลูกค้าก่อนอัปโหลดขึ้น S3',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS ดูแล Security OF the Cloud (Data Center, Hardware) ส่วน OS และข้อมูลเป็นของเรา',
    relatedTermIds: ['shared-responsibility'],
  },
  {
    id: 'm4-boss-2',
    sectionRef: 'Section 4.2',
    scenarioTh:
      'ฟังก์ชัน AWS Lambda ต้องเขียนข้อมูลลง DynamoDB โดยไม่ฝัง Access Key ถาวร',
    questionTh: 'ควรกำหนดสิทธิ์ให้ Lambda ด้วยองค์ประกอบ IAM ใด?',
    options: [
      'สร้าง IAM User ใหม่แล้วนำ Access Key ไปใส่ในโค้ด',
      'สร้าง IAM Role ที่มีสิทธิ์เฉพาะตารางเป้าหมายแล้วแนบให้ Lambda',
      'เพิ่มฟังก์ชัน Lambda เข้าไปใน IAM Group ของทีมนักพัฒนา',
      'เปิดใช้สิทธิ์ Root User Access Key เพื่อความรวดเร็ว',
    ],
    correctIndex: 1,
    explanationTh:
      'IAM Role ให้สิทธิ์ชั่วคราวกับ Lambda หรือ EC2 ได้ปลอดภัยโดยไม่ต้องฝังคีย์ถาวร',
    relatedTermIds: ['aws-iam', 'iam-role', 'least-privilege'],
  },
  {
    id: 'm4-boss-3',
    sectionRef: 'Section 4.2',
    scenarioTh:
      'นักศึกษาฝึกงาน 5 คนต้องมีสิทธิ์อ่านไฟล์ S3 เหมือนกันตามหลักสิทธิ์เท่าที่จำเป็น',
    questionTh: 'แนวทางจัดการ IAM ที่ดีที่สุดคือข้อใด?',
    options: [
      'แนบ AdministratorAccess Policy ให้ทุกคนเพื่อให้ทำงานไม่ติดขัด',
      'สร้าง IAM User แยกแต่ละคน ใส่ใน IAM Group เดียวกัน และแนบ Policy สิทธิ์อ่านเท่านั้น',
      'สร้าง IAM User กลาง 1 บัญชีพร้อมรหัสผ่านเดียวให้ทั้ง 5 คนใช้ร่วมกัน',
      'ตั้งค่า Explicit Deny บนทุก Policy เพื่อให้ระบบปลอดภัยสูงสุด',
    ],
    correctIndex: 1,
    explanationTh:
      'สร้าง IAM User แยกแต่ละคน ใส่เข้า Group เดียวกัน และให้สิทธิ์อ่านตาม Least Privilege',
    relatedTermIds: ['aws-iam', 'least-privilege'],
  },
  {
    id: 'm4-boss-4',
    sectionRef: 'Section 4.3',
    scenarioTh:
      'คุณเพิ่งเปิดบัญชี AWS ใหม่และต้องการป้องกันบัญชี Root User ไม่ให้ถูกแฮก',
    questionTh: 'ข้อใดคือแนวทางปฏิบัติที่สำคัญที่สุดสำหรับ Root User?',
    options: [
      'เปิดใช้งาน MFA และไม่ใช้ Root User ในการทำงานประจำวัน',
      'สร้าง Access Key ของ Root User แล้วแชร์ให้ทีม Dev ใช้งาน',
      'เปลี่ยนชื่อบัญชี Root User เป็น IAM Group เพื่อแจกสิทธิ์ให้ทีม',
      'ใช้ Root User สร้างและจัดการเครื่อง EC2 ทุกวันเพื่อลดจำนวนบัญชี',
    ],
    correctIndex: 0,
    explanationTh:
      'ต้องเปิด MFA ให้ Root User ทันทีและหยุดใช้ทำงานประจำวัน โดยเปลี่ยนไปใช้ IAM User',
    relatedTermIds: ['mfa', 'aws-iam'],
  },
  {
    id: 'm4-boss-5',
    sectionRef: 'Section 4.4',
    scenarioTh:
      'เมื่อคืนมีคนลบเครื่อง EC2 สำคัญ หัวหน้าอยากเช็กย้อนหลังว่าใครสั่งลบจาก IP ใด',
    questionTh: 'ควรเข้าไปตรวจสอบประวัติ API Audit Log ที่บริการใด?',
    options: ['AWS Shield', 'AWS CloudTrail', 'AWS Artifact', 'AWS KMS'],
    correctIndex: 1,
    explanationTh:
      'AWS CloudTrail บันทึกประวัติการเรียก API ทั้งหมด ช่วยเช็กได้ทันทีว่าใครทำอะไรเมื่อไร',
    relatedTermIds: ['aws-cloudtrail'],
  },
  {
    id: 'm4-boss-6',
    sectionRef: 'Section 4.4',
    scenarioTh:
      'เว็บอีคอมเมิร์ซต้องการป้องกันทั้งการยิง DDoS และการเจาะระบบด้วย SQL Injection',
    questionTh: 'คู่บริการใดของ AWS รับมือภัยคุกคามทั้งสองนี้ได้ตรงจุด?',
    options: [
      'AWS Shield สำหรับ DDoS และ AWS WAF สำหรับ SQL Injection',
      'AWS WAF สำหรับ DDoS และ AWS CloudTrail สำหรับ SQL Injection',
      'AWS KMS สำหรับ DDoS และ AWS Config สำหรับ SQL Injection',
      'AWS Artifact สำหรับ DDoS และ AWS IAM สำหรับ SQL Injection',
    ],
    correctIndex: 0,
    explanationTh:
      'AWS Shield ป้องกันการยิง DDoS ส่วน AWS WAF กรองการโจมตีเว็บอย่าง SQL Injection',
    relatedTermIds: ['aws-shield', 'aws-waf'],
  },
  {
    id: 'm4-boss-7',
    sectionRef: 'Section 4.5',
    scenarioTh:
      'ทีมความปลอดภัยอยากสร้างและหมุนเวียนกุญแจเข้ารหัสข้อมูลใน EBS และ RDS',
    questionTh: 'บริการใดของ AWS ที่รับผิดชอบงานด้านนี้?',
    options: ['AWS KMS', 'AWS WAF', 'AWS CloudTrail', 'AWS Config'],
    correctIndex: 0,
    explanationTh:
      'AWS KMS ใช้สร้าง จัดการ และหมุนเวียนกุญแจสำหรับ Encryption at Rest บน AWS',
    relatedTermIds: ['aws-kms'],
  },
  {
    id: 'm4-boss-8',
    sectionRef: 'Section 4.6',
    scenarioTh:
      'ฝ่ายตรวจสอบอยากให้จดประวัติการแก้ค่า S3 และ Security Group พร้อมเตือนถ้าผิดกฎ',
    questionTh: 'ควรเลือกใช้บริการใดของ AWS?',
    options: ['AWS Artifact', 'AWS Config', 'AWS Shield', 'AWS KMS'],
    correctIndex: 1,
    explanationTh:
      'AWS Config ติดตามประวัติการตั้งค่าและตรวจกฎ Compliance ส่วน Artifact ใช้โหลดใบเซอร์',
    relatedTermIds: ['aws-config', 'aws-artifact'],
  },
  {
    id: 'm4-boss-9',
    sectionRef: 'Section 4.1',
    scenarioTh:
      'องค์กรรันเว็บบน EC2 และกำลังแบ่งหน้าที่ความปลอดภัยตาม Shared Responsibility',
    questionTh: 'ข้อใดเป็นความรับผิดชอบของลูกค้าโดยตรง?',
    options: [
      'การควบคุมสิทธิ์เข้า-ออกห้อง Data Center ของ AWS',
      'การอัปเดต Patch ให้ Hypervisor และเครือข่ายหลักของ AWS',
      'การตั้งค่า Security Groups และอัปเดต Patch ให้ Guest OS บน EC2',
      'การทำลาย Hard Disk เก่าที่ปลดระวางในศูนย์ข้อมูล',
    ],
    correctIndex: 2,
    explanationTh:
      'ลูกค้าดูแล Security IN the Cloud ทั้ง Security Groups, Patch Guest OS และข้อมูลเอง',
    relatedTermIds: ['shared-responsibility'],
  },
  {
    id: 'm4-boss-10',
    sectionRef: 'Section 4.3',
    scenarioTh:
      'ทีมบังคับให้พนักงานกรอกรหัส OTP 6 หลักเพิ่มจากรหัสผ่านก่อนเข้า AWS Console',
    questionTh: 'มาตรการยืนยันตัวตนนี้คือข้อใด?',
    options: [
      'Multi-Factor Authentication',
      'IAM Password Policy',
      'IAM Role Assumption',
      'AWS Key Management Service',
    ],
    correctIndex: 0,
    explanationTh:
      'MFA เพิ่มชั้นยืนยันตัวตนด้วย OTP ช่วยกันแฮกแม้รหัสผ่านหลักจะรั่วไหลออกไป',
    relatedTermIds: ['mfa', 'aws-iam'],
  },
  {
    id: 'm4-boss-11',
    sectionRef: 'Section 4.5',
    scenarioTh:
      'แอปธนาคารอยากป้องกันไม่ให้ข้อมูลบัญชีถูกดักอ่านระหว่างส่งผ่านเน็ตไป AWS',
    questionTh: 'ควรใช้แนวทางปกป้องข้อมูลแบบใด?',
    options: [
      'Encryption in Transit ด้วย HTTPS และ TLS',
      'Encryption at Rest ด้วย AWS KMS',
      'การเปิดบันทึกประวัติ API ด้วย AWS CloudTrail',
      'การกำหนดสิทธิ์ด้วย IAM Group Policy',
    ],
    correctIndex: 0,
    explanationTh:
      'Encryption in Transit ด้วย HTTPS/TLS เข้ารหัสข้อมูลระหว่างรับ-ส่งผ่านเครือข่าย',
    relatedTermIds: ['aws-kms', 'shared-responsibility'],
  },
  {
    id: 'm4-boss-12',
    sectionRef: 'Section 4.6',
    scenarioTh:
      'ผู้ตรวจสอบภายนอกขอใบรับรอง ISO 27001 และรายงาน SOC 2 ของ AWS ไปตรวจสอบ',
    questionTh: 'ควรเข้าไปดาวน์โหลดเอกสารเหล่านี้จากบริการใดของ AWS?',
    options: [
      'AWS Config',
      'AWS Artifact',
      'AWS CloudTrail',
      'AWS Trusted Advisor',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS Artifact เป็นศูนย์ Self-service สำหรับโหลดใบรับรอง ISO 27001 และ SOC ได้ทันที',
    relatedTermIds: ['aws-artifact', 'aws-config'],
  },
];
