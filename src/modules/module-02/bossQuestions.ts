import type { BossQuestion } from '../../types/course';

export const MODULE_2_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm2-boss-1',
    sectionRef: 'Section 2.1',
    scenarioTh:
      'บริษัทรัน EC2 ต่อเนื่อง 24 ชม. นาน 3 ปี อยากประหยัดสุดโดยไม่เสี่ยงโดนยึดเครื่อง',
    questionTh: 'ควรเลือกโมเดลคิดราคา EC2 แบบใด?',
    options: [
      'On-Demand Instances',
      'Savings Plans หรือ Reserved Instances',
      'Spot Instances',
      'AWS Free Tier',
    ],
    correctIndex: 1,
    explanationTh:
      'Savings Plans หรือ Reserved ลดค่า Compute สูงสุด ~72% และไม่ถูกเรียกคืนเครื่อง',
    relatedTermIds: ['cost-drivers'],
  },
  {
    id: 'm2-boss-2',
    sectionRef: 'Section 2.1',
    scenarioTh:
      'ทีมนักศึกษาอยากคำนวณงบรายเดือนล่วงหน้า ก่อนกดเปิด EC2 และ RDS จริง',
    questionTh: 'ควรใช้เครื่องมือใดของ AWS ในการประเมินราคาล่วงหน้า?',
    options: [
      'AWS Cost Explorer',
      'AWS Pricing Calculator',
      'AWS Budgets',
      'AWS Cost & Usage Report',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS Pricing Calculator ใช้จำลองและประเมินค่าใช้จ่ายล่วงหน้าก่อนสร้างจริง',
    relatedTermIds: ['aws-pricing-calculator'],
  },
  {
    id: 'm2-boss-3',
    sectionRef: 'Section 2.2',
    scenarioTh:
      'ผู้บริหารเทียบความคุ้มค่า 3 ปี ระหว่างซื้อ Server กับ AWS โดยรวมไฟ แอร์ คนดูแล',
    questionTh: 'การวิเคราะห์ต้นทุนรวมทั้งหมดนี้เรียกว่าอะไร?',
    options: [
      'Consolidated Billing',
      'Total Cost of Ownership (TCO)',
      'Volume Discount Tiering',
      'Cost Allocation Tagging',
    ],
    correctIndex: 1,
    explanationTh:
      'TCO คือการคิดต้นทุนรวมตลอดอายุระบบ ทั้งราคาเครื่อง ค่าไฟ แอร์ พื้นที่ และคนดูแล',
    relatedTermIds: ['tco'],
  },
  {
    id: 'm2-boss-4',
    sectionRef: 'Section 2.3',
    scenarioTh:
      'บริษัทมีบัญชี AWS แยกตามแผนก 8 บัญชี อยากรวมจ่ายบิลเดียวพร้อมรับส่วนลดรวม',
    questionTh: 'Feature ใดของ AWS Organizations ที่ตอบโจทย์นี้?',
    options: [
      'Service Control Policies (SCP)',
      'Consolidated Billing',
      'AWS Cost Explorer',
      'AWS Budgets',
    ],
    correctIndex: 1,
    explanationTh:
      'Consolidated Billing รวมทุกบัญชีเป็นบิลเดียวและนับยอดรวมรับ Volume Discount',
    relatedTermIds: ['aws-organizations', 'consolidated-billing'],
  },
  {
    id: 'm2-boss-5',
    sectionRef: 'Section 2.3',
    scenarioTh:
      'หัวหน้าไอทีอยากตั้งกฎส่วนกลางห้ามทุกบัญชีในแผนก Dev เปิดเครื่อง GPU ราคาแพง',
    questionTh: 'Feature ใดของ AWS Organizations ใช้คุมสิทธิ์ระดับบัญชี?',
    options: [
      'Consolidated Billing',
      'Service Control Policies (SCP)',
      'AWS Budgets',
      'AWS Trusted Advisor',
    ],
    correctIndex: 1,
    explanationTh:
      'SCP ใช้กำหนดเพดานสิทธิ์จากส่วนกลาง คุมได้ว่าบัญชีลูกหรือ OU ไหนห้ามทำอะไร',
    relatedTermIds: ['scp', 'aws-organizations'],
  },
  {
    id: 'm2-boss-6',
    sectionRef: 'Section 2.4',
    scenarioTh:
      'Startup มีงบเดือนละ $300 อยากให้ส่งอีเมลเตือนทันทีเมื่อยอดใช้แตะ 80% ของงบ',
    questionTh: 'ควรตั้งค่าการแจ้งเตือนนี้ที่บริการใด?',
    options: [
      'AWS Budgets',
      'AWS Cost Explorer',
      'AWS Cost & Usage Report',
      'AWS Pricing Calculator',
    ],
    correctIndex: 0,
    explanationTh:
      'AWS Budgets ใช้ตั้งเพดานงบประมาณและส่งแจ้งเตือนอัตโนมัติก่อนงบบานปลาย',
    relatedTermIds: ['aws-budgets', 'aws-cost-explorer'],
  },
  {
    id: 'm2-boss-7',
    sectionRef: 'Section 2.4',
    scenarioTh:
      'หัวหน้าทีมอยากดูกราฟค่าใช้จ่ายย้อนหลัง 12 เดือน เพื่อเช็กว่าบริการไหนแพงผิดปกติ',
    questionTh: 'เครื่องมือใดเหมาะที่สุดสำหรับดูกราฟวิเคราะห์ย้อนหลัง?',
    options: [
      'AWS Pricing Calculator',
      'AWS Cost Explorer',
      'AWS Budgets',
      'AWS Cost & Usage Report',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS Cost Explorer ใช้ดูกราฟค่าใช้จ่ายย้อนหลังและคาดการณ์แนวโน้มในอนาคต',
    relatedTermIds: ['aws-cost-explorer', 'aws-cur'],
  },
  {
    id: 'm2-boss-8',
    sectionRef: 'Section 2.5',
    scenarioTh:
      'เว็บรันระบบจริง ต้องการ Support 24/7 ตอบกลับ < 30 นาที พร้อมทีม Pooled TAMs',
    questionTh: 'ควรเลือก AWS Support Plan แพ็กเกจใด?',
    options: ['Developer', 'Business', 'Enterprise On-Ramp', 'Enterprise'],
    correctIndex: 2,
    explanationTh:
      'Enterprise On-Ramp ตอบกลับวิกฤต < 30 นาที พร้อม Pooled TAMs ในงบที่ประหยัดกว่า',
    relatedTermIds: ['tam'],
  },
  {
    id: 'm2-boss-9',
    sectionRef: 'Section 2.1',
    scenarioTh:
      'เว็บสื่ออัปโหลดวิดีโอ 5 TB ขึ้น S3 และสตรีมวิดีโอออกให้ผู้ชมผ่านเน็ตอีก 2 TB',
    questionTh: 'Data Transfer แบบใดที่ทำให้เกิดค่าใช้จ่ายหลักบน AWS?',
    options: [
      'Inbound Data Transfer จากอินเทอร์เน็ตเข้าสู่ AWS',
      'Outbound Data Transfer จาก AWS ออกสู่อินเทอร์เน็ต',
      'Data Transfer ภายใน Availability Zone เดียวกัน',
      'การอัปโหลดไฟล์ผ่าน AWS Management Console',
    ],
    correctIndex: 1,
    explanationTh:
      'Inbound เข้า AWS มักฟรี ส่วน Outbound ออกสู่เน็ตคือหนึ่งใน 3 Cost Drivers หลัก',
    relatedTermIds: ['cost-drivers'],
  },
  {
    id: 'm2-boss-10',
    sectionRef: 'Section 2.2',
    scenarioTh:
      'ทีมเทียบราคาซื้อ Server เองกับเช่า AWS แล้วดูเหมือนถูกกว่าเพราะนับแค่ค่าเครื่อง',
    questionTh: 'ต้นทุนแฝงใดที่ต้องรวมด้วยเพื่อให้การเทียบ TCO ครบถ้วน?',
    options: [
      'ค่าไฟ ค่าแอร์ พื้นที่ห้อง Server และค่าจ้างทีมดูแลระบบ',
      'ส่วนลด Volume Discount จาก Consolidated Billing',
      'ค่าธรรมเนียมการใช้งาน AWS Pricing Calculator',
      'ค่าโควตา AWS Free Tier ในช่วง 12 เดือนแรก',
    ],
    correctIndex: 0,
    explanationTh:
      'TCO ของ On-Premises ต้องรวมค่าไฟ แอร์ พื้นที่ และค่าจ้างคนดูแลตลอดอายุเครื่อง',
    relatedTermIds: ['tco', 'capex', 'opex'],
  },
  {
    id: 'm2-boss-11',
    sectionRef: 'Section 2.4',
    scenarioTh:
      'ฝ่ายบัญชีต้องการไฟล์รายงานบิลละเอียดสุดระดับรายชม. ส่งออกลง S3 ไปทำ BI ต่อ',
    questionTh: 'ควรเปิดใช้งานเครื่องมือใดของ AWS สำหรับงานนี้?',
    options: [
      'AWS Cost Explorer',
      'AWS Budgets',
      'AWS Cost & Usage Report',
      'AWS Pricing Calculator',
    ],
    correctIndex: 2,
    explanationTh:
      'Cost & Usage Report ละเอียดที่สุดและส่งออกเป็น CSV/Parquet ลง S3 ได้ทันที',
    relatedTermIds: ['aws-cur', 'aws-cost-explorer'],
  },
  {
    id: 'm2-boss-12',
    sectionRef: 'Section 2.5',
    scenarioTh:
      'บริษัทรัน Production อยากได้ Support ที่คุ้มสุด มีทีม 24/7 และตอบกลับ < 1 ชม.',
    questionTh: 'ควรเลือก AWS Support Plan แพ็กเกจใด?',
    options: ['Basic', 'Developer', 'Business', 'Enterprise'],
    correctIndex: 2,
    explanationTh:
      'AWS Business Support คุ้มค่าสุดสำหรับ Production ได้ 24/7 และตอบกลับ < 1 ชม.',
    relatedTermIds: ['tam'],
  },
];
