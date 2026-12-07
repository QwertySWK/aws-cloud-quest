import type { BossQuestion } from '../../types/course';

export const MODULE_4_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm4-boss-1',
    sectionRef: 'Section 4.1',
    scenarioTh:
      'บริษัทเช่าเครื่อง Amazon EC2 เพื่อรันเว็บแอปพลิเคชันและกำลังแบ่งหน้าที่ด้านความปลอดภัยระหว่างทีมของบริษัทกับ AWS',
    questionTh: 'ตาม AWS Shared Responsibility Model ข้อใดเป็นความรับผิดชอบของ AWS?',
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
      'นักพัฒนาต้องการให้โปรแกรมที่รันอยู่บนเครื่อง Amazon EC2 เข้าไปอ่านไฟล์จาก Amazon S3 ได้โดยไม่ต้องเก็บ Access Key ถาวรไว้ในเครื่อง',
    questionTh: 'วิธีที่ปลอดภัยและแนะนำโดย AWS คือข้อใด?',
    options: [
      'ใช้บัญชี Root User ล็อกอินค้างไว้บน EC2',
      'สร้าง IAM Role ที่มีสิทธิ์อ่าน S3 แล้วแนบให้ EC2 Instance',
      'เปิดถัง S3 ให้เป็น Public เพื่อให้ทุกคนอ่านได้',
      'เขียนรหัสผ่าน IAM User ลงในไฟล์โค้ดโดยตรง',
    ],
    correctIndex: 1,
    explanationTh:
      'IAM Role มอบสิทธิ์ชั่วคราวให้กับบริการ AWS อย่าง EC2 หรือ Lambda ได้อย่างปลอดภัยโดยไม่ต้องฝัง Access Key ถาวร',
    relatedTermIds: ['aws-iam', 'iam-role', 'least-privilege'],
  },
  {
    id: 'm4-boss-3',
    sectionRef: 'Section 4.2',
    scenarioTh:
      'บริษัทมีนักศึกษาฝึกงาน 5 คนที่ต้องการสิทธิ์อ่านไฟล์ S3 เหมือนกันทั้งหมด และต้องให้สิทธิ์เฉพาะเท่าที่จำเป็นต่อการทำงานเท่านั้น',
    questionTh: 'แนวทางจัดการ IAM ที่ดีที่สุดคือข้อใด?',
    options: [
      'ให้สิทธิ์ AdministratorAccess กับทุกคนเพื่อให้ทำงานสะดวก',
      'สร้าง IAM User แยกแต่ละคน ใส่ไว้ใน IAM Group เดียวกัน และแนบ Policy สิทธิ์อ่านเท่านั้น',
      'ให้ทุกคนใช้ Username และ Password เดียวกัน',
      'แจก Root User ให้ทุกคนสลับกันใช้',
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
    questionTh: 'ข้อใดคือแนวทางปฏิบัติที่สำคัญที่สุดสำหรับบัญชี Root User?',
    options: [
      'เปิดใช้งาน MFA และไม่ใช้ Root User ในการทำงานประจำวัน',
      'สร้าง Access Key ของ Root User แล้วแชร์ให้ทีม Dev ใช้งาน',
      'ปิดการตั้งรหัสผ่านเพื่อให้เข้าใช้งานได้เร็วขึ้น',
      'ใช้ Root User สร้างและจัดการเครื่อง EC2 ทุกวัน',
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
    questionTh: 'คู่บริการใดของ AWS ที่ออกแบบมาเพื่อรับมือภัยคุกคามทั้งสองนี้โดยตรง?',
    options: [
      'AWS Shield สำหรับ DDoS และ AWS WAF สำหรับ SQL Injection',
      'AWS Artifact สำหรับ DDoS และ AWS KMS สำหรับ SQL Injection',
      'Amazon S3 สำหรับ DDoS และ AWS Budgets สำหรับ SQL Injection',
      'AWS Organizations สำหรับทั้งสองอย่าง',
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
      'องค์กรต้องการเข้ารหัสข้อมูลที่จัดเก็บอยู่ใน Amazon S3 และ Amazon RDS (Encryption at Rest) พร้อมควบคุมกุญแจเข้ารหัสจากศูนย์กลาง',
    questionTh: 'บริการใดของ AWS ที่ใช้สร้างและจัดการกุญแจเข้ารหัสนี้?',
    options: ['AWS KMS', 'Amazon CloudFront', 'AWS Artifact', 'AWS Shield'],
    correctIndex: 0,
    explanationTh:
      'AWS KMS (Key Management Service) ใช้สร้าง จัดการ และควบคุมกุญแจเข้ารหัสสำหรับ Encryption at Rest บนบริการต่างๆ ของ AWS',
    relatedTermIds: ['aws-kms'],
  },
  {
    id: 'm4-boss-8',
    sectionRef: 'Section 4.6',
    scenarioTh:
      'ทีมตรวจสอบภายในต้องการดาวน์โหลดรายงาน SOC และใบรับรอง ISO 27001 ของ AWS เพื่อนำไปยื่นให้หน่วยงานกำกับดูแล',
    questionTh: 'ต้องเข้าไปดาวน์โหลดเอกสาร Compliance เหล่านี้จากบริการใด?',
    options: ['AWS CloudTrail', 'AWS Artifact', 'AWS WAF', 'AWS IAM'],
    correctIndex: 1,
    explanationTh:
      'AWS Artifact เป็นพอร์ทัลแบบ Self-service สำหรับดาวน์โหลดรายงานและใบรับรองมาตรฐาน Compliance ของ AWS เช่น ISO 27001, SOC และ PCI-DSS',
    relatedTermIds: ['aws-artifact'],
  },
];
