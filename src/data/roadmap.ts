import type { ModuleMeta } from '../types/course';

export const COURSE_ROADMAP: ModuleMeta[] = [
  {
    id: 'module-01',
    number: 1,
    titleEn: 'Cloud Concepts Overview',
    titleTh: 'ปูพื้นฐานแนวคิด Cloud Computing',
    descriptionTh:
      'เข้าใจว่า Cloud คืออะไร แตกต่างจาก Server ตั้งเองยังไง รู้จัก IaaS/PaaS/SaaS, 6 ข้อดีของ Cloud, วิธีคุยกับ AWS และกรอบแนวคิด AWS CAF',
    sectionTags: ['1.1 Intro to Cloud', '1.2 Six Advantages', '1.3 Intro to AWS', '1.4 AWS CAF'],
    status: 'available',
    estimatedMinutes: 15,
    stageCount: 6,
  },
  {
    id: 'module-02',
    number: 2,
    titleEn: 'Cloud Economics and Billing',
    titleTh: 'เศรษฐศาสตร์คลาวด์และการคิดค่าใช้จ่าย',
    descriptionTh:
      'หลักการคิดราคา AWS, Total Cost of Ownership, AWS Organizations, เครื่องมือคุมงบ และแพ็กเกจ AWS Support',
    sectionTags: ['2.1 Pricing', '2.2 TCO', '2.3 Organizations', '2.4 Cost Tools', '2.5 Support'],
    status: 'available',
    estimatedMinutes: 15,
    stageCount: 5,
  },
  {
    id: 'module-03',
    number: 3,
    titleEn: 'AWS Global Infrastructure Overview',
    titleTh: 'โครงสร้างพื้นฐานระดับโลกของ AWS',
    descriptionTh:
      'เจาะลึก Regions, Availability Zones, Edge Locations และภาพรวมกลุ่มบริการหลักของ AWS',
    sectionTags: ['3.1 Regions & AZs', '3.1 Edge Locations', '3.2 Core Services'],
    status: 'available',
    estimatedMinutes: 12,
    stageCount: 4,
  },
  {
    id: 'module-04',
    number: 4,
    titleEn: 'AWS Cloud Security',
    titleTh: 'ความปลอดภัยบนคลาวด์และ IAM',
    descriptionTh:
      'Shared Responsibility Model, การจัดการสิทธิ์ด้วย IAM, การป้องกันบัญชีและข้อมูลบน AWS และ Compliance',
    sectionTags: ['4.1 Shared Resp.', '4.2 IAM', '4.3–4.4 Accounts', '4.5 Data', '4.6 Compliance'],
    status: 'available',
    estimatedMinutes: 18,
    stageCount: 7,
  },
  {
    id: 'module-05',
    number: 5,
    titleEn: 'Networking and Content Delivery',
    titleTh: 'ระบบเครือข่าย VPC และ CloudFront',
    descriptionTh:
      'พื้นฐาน CIDR, การสร้าง Amazon VPC, Subnets, Route Tables, Security Groups, NACLs, Route 53 และ CloudFront',
    sectionTags: ['5.1 CIDR', '5.2–5.3 VPC', '5.4 SG & NACL', '5.5 Route 53', '5.6 CloudFront'],
    status: 'available',
    estimatedMinutes: 22,
    stageCount: 7,
  },
  {
    id: 'module-06',
    number: 6,
    titleEn: 'Compute',
    titleTh: 'พลังประมวลผล EC2, Containers และ Lambda',
    descriptionTh:
      'Amazon EC2, ประเภท Instance, โมเดลการคิดราคา EC2, Container Services และ Serverless ด้วย AWS Lambda',
    sectionTags: ['Amazon EC2', 'Pricing Options', 'Containers', 'AWS Lambda'],
    status: 'coming_soon',
    estimatedMinutes: 20,
    stageCount: 6,
  },
  {
    id: 'module-07',
    number: 7,
    titleEn: 'Storage',
    titleTh: 'พื้นที่จัดเก็บข้อมูล S3, EBS และ EFS',
    descriptionTh:
      'เปรียบเทียบ Block, File และ Object Storage พร้อมเจาะลึก Amazon S3, EBS, EFS และ Glacier',
    sectionTags: ['Amazon S3', 'Amazon EBS', 'Amazon EFS', 'Storage Classes'],
    status: 'coming_soon',
    estimatedMinutes: 15,
    stageCount: 5,
  },
  {
    id: 'module-08',
    number: 8,
    titleEn: 'Databases',
    titleTh: 'ฐานข้อมูลบน AWS (RDS, DynamoDB, Redshift)',
    descriptionTh:
      'เลือกใช้ฐานข้อมูลให้ถูกงาน ระหว่าง Relational (RDS/Aurora), NoSQL (DynamoDB) และ Data Warehouse (Redshift)',
    sectionTags: ['Amazon RDS', 'DynamoDB', 'Redshift', 'Aurora'],
    status: 'coming_soon',
    estimatedMinutes: 15,
    stageCount: 5,
  },
  {
    id: 'module-09',
    number: 9,
    titleEn: 'Cloud Architecture',
    titleTh: 'การออกแบบสถาปัตยกรรมคลาวด์',
    descriptionTh:
      'หลักการออกแบบระบบให้เสถียร ยืดหยุ่น และไม่ล่มง่าย ด้วย AWS Well-Architected Framework ทั้ง 6 เสาหลัก',
    sectionTags: ['Well-Architected', 'High Availability', 'Fault Tolerance'],
    status: 'coming_soon',
    estimatedMinutes: 18,
    stageCount: 5,
  },
  {
    id: 'module-10',
    number: 10,
    titleEn: 'Automatic Scaling and Monitoring',
    titleTh: 'การขยายระบบอัตโนมัติและการเฝ้าระวัง',
    descriptionTh:
      'กระจายโหลดด้วย Elastic Load Balancing (ELB), เพิ่ม-ลดเครื่องอัตโนมัติด้วย Auto Scaling และเฝ้าระวังด้วย CloudWatch',
    sectionTags: ['ELB', 'EC2 Auto Scaling', 'Amazon CloudWatch'],
    status: 'coming_soon',
    estimatedMinutes: 15,
    stageCount: 5,
  },
];
