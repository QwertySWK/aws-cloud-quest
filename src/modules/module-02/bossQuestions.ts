import type { BossQuestion } from '../../types/course';

export const MODULE_2_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm2-boss-1',
    sectionRef: 'Section 2.1',
    scenarioTh:
      'บริษัทกำลังวางแผนย้ายไฟล์วิดีโอขนาด 10 TB ขึ้นไปเก็บไว้บน AWS Cloud และเปิดให้ลูกค้าดาวน์โหลดไฟล์จากอินเทอร์เน็ต',
    questionTh: 'ข้อใดกล่าวถึงค่า Data Transfer บน AWS ได้ถูกต้องที่สุด?',
    options: [
      'คิดเงินทั้งขาเข้าและขาออกในอัตราเท่ากัน',
      'Inbound ขาเข้า AWS มักฟรี ส่วน Outbound ขาออกสู่อินเทอร์เน็ตคิดค่าบริการ',
      'Outbound ขาออกฟรี แต่ Inbound ขาเข้าคิดค่าบริการ',
      'Data Transfer ฟรีทั้งหมดไม่จำกัดปริมาณ',
    ],
    correctIndex: 1,
    explanationTh:
      'กฎหลักของ AWS คือ Inbound Data Transfer เข้า AWS มักไม่มีค่าใช้จ่าย แต่ Outbound Data Transfer ส่งออกสู่อินเทอร์เน็ตจะคิดค่าบริการตามปริมาณ GB',
    relatedTermIds: ['cost-drivers'],
  },
  {
    id: 'm2-boss-2',
    sectionRef: 'Section 2.1',
    scenarioTh:
      'ทีมนักศึกษาอยากลองคำนวณงบประมาณรายเดือนล่วงหน้าก่อนจะไปกดสร้าง EC2 และฐานข้อมูล RDS จริงบน AWS',
    questionTh: 'ควรใช้เครื่องมือใดของ AWS ในการประเมินราคาครั้งนี้?',
    options: [
      'AWS Cost Explorer',
      'AWS Pricing Calculator',
      'AWS Organizations',
      'AWS Trusted Advisor',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS Pricing Calculator ใช้สำหรับจำลองและประเมินค่าใช้จ่ายล่วงหน้าก่อนลงมือสร้างทรัพยากรจริง',
    relatedTermIds: ['aws-pricing-calculator'],
  },
  {
    id: 'm2-boss-3',
    sectionRef: 'Section 2.2',
    scenarioTh:
      'ผู้บริหารกำลังเปรียบเทียบความคุ้มค่า 3 ปี ระหว่างการซื้อเครื่อง Server มาตั้งเองกับการย้ายขึ้น AWS โดยต้องการนับรวมค่าไฟ ค่าแอร์ ค่าเช่าพื้นที่ และค่าจ้างคนดูแลด้วย',
    questionTh: 'การวิเคราะห์ต้นทุนรวมทั้งหมดนี้เรียกว่าอะไร?',
    options: [
      'Consolidated Billing',
      'Total Cost of Ownership',
      'AWS Free Tier',
      'Service Control Policy',
    ],
    correctIndex: 1,
    explanationTh:
      'Total Cost of Ownership หรือ TCO คือการประเมินต้นทุนทั้งหมดตลอดอายุการใช้งาน รวมถึงต้นทุนแฝงอย่างค่าไฟ แอร์ พื้นที่ และแรงงาน',
    relatedTermIds: ['tco'],
  },
  {
    id: 'm2-boss-4',
    sectionRef: 'Section 2.3',
    scenarioTh:
      'บริษัทมีบัญชี AWS แยกตามแผนกทั้งหมด 8 บัญชี และอยากรวมจ่ายเป็นใบแจ้งหนี้เดียวพร้อมรับส่วนลดปริมาณการใช้งานรวมกัน',
    questionTh: 'ฟีเจอร์ใดของ AWS Organizations ที่ตอบโจทย์นี้โดยตรง?',
    options: [
      'Service Control Policies',
      'Consolidated Billing',
      'AWS Budgets',
      'AWS Free Tier',
    ],
    correctIndex: 1,
    explanationTh:
      'Consolidated Billing ใน AWS Organizations ช่วยรวมทุกบัญชีมาออกเป็น 1 บิลเดียว และนับปริมาณการใช้งานรวมกันเพื่อให้ได้ Volume Discount',
    relatedTermIds: ['aws-organizations', 'consolidated-billing'],
  },
  {
    id: 'm2-boss-5',
    sectionRef: 'Section 2.3',
    scenarioTh:
      'หัวหน้าฝ่ายไอทีต้องการตั้งกฎจากส่วนกลางเพื่อห้ามทุกบัญชีลูกในแผนก Dev เปิดใช้งานเครื่อง EC2 สเปก GPU ราคาแพง',
    questionTh: 'ควรใช้ฟีเจอร์ใดใน AWS Organizations เพื่อจำกัดสิทธิ์ระดับบัญชีนี้?',
    options: [
      'AWS Cost Explorer',
      'Service Control Policies',
      'AWS Pricing Calculator',
      'AWS Basic Support',
    ],
    correctIndex: 1,
    explanationTh:
      'Service Control Policies หรือ SCP ใช้กำหนดเพดานสิทธิ์จากส่วนกลางเพื่อคุมว่าบัญชีลูกหรือ OU ไหนทำอะไรได้หรือห้ามทำอะไร',
    relatedTermIds: ['scp', 'aws-organizations'],
  },
  {
    id: 'm2-boss-6',
    sectionRef: 'Section 2.4',
    scenarioTh:
      'สตาร์ทอัพมีงบ Cloud เดือนละ $300 และต้องการให้ระบบส่งอีเมลแจ้งเตือนทันทีเมื่อยอดค่าใช้จ่ายจริงหรือยอดคาดการณ์แตะ 80% ของงบ',
    questionTh: 'ควรตั้งค่าการแจ้งเตือนนี้ที่บริการใด?',
    options: [
      'AWS Budgets',
      'AWS Pricing Calculator',
      'AWS Cost & Usage Report',
      'AWS Organizations',
    ],
    correctIndex: 0,
    explanationTh:
      'AWS Budgets ออกแบบมาเพื่อตั้งเพดานงบประมาณและส่งแจ้งเตือนอัตโนมัติเมื่อยอดใช้จ่ายใกล้เกินหรือเกินงบที่กำหนด',
    relatedTermIds: ['aws-budgets', 'aws-cost-explorer'],
  },
  {
    id: 'm2-boss-7',
    sectionRef: 'Section 2.4',
    scenarioTh:
      'ผู้จัดการฝ่ายวิศวกรรมอยากเปิดดูกราฟแนวโน้มค่าใช้จ่ายย้อนหลัง 12 เดือน เพื่อดูว่าบริการ AWS ตัวไหนที่ค่าใช้จ่ายพุ่งสูงขึ้นผิดปกติ',
    questionTh: 'เครื่องมือใดเหมาะสมที่สุดสำหรับการดูกราฟวิเคราะห์ย้อนหลังนี้?',
    options: [
      'AWS Pricing Calculator',
      'AWS Cost Explorer',
      'Service Control Policies',
      'AWS Basic Support',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS Cost Explorer ใช้แสดงกราฟวิเคราะห์ยอดค่าใช้จ่ายย้อนหลังและคาดการณ์แนวโน้มในอนาคตได้สะดวกที่สุด',
    relatedTermIds: ['aws-cost-explorer', 'aws-cur'],
  },
  {
    id: 'm2-boss-8',
    sectionRef: 'Section 2.5',
    scenarioTh:
      'ธนาคารรันระบบหลัก Mission-Critical บน AWS ต้องการความช่วยเหลือเร่งด่วนภายใน 15 นาที และต้องการ Technical Account Manager ประจำองค์กร',
    questionTh: 'ต้องเลือก AWS Support Plan แพ็กเกจใด?',
    options: ['Basic', 'Developer', 'Business', 'Enterprise'],
    correctIndex: 3,
    explanationTh:
      'AWS Enterprise Support เป็นแพ็กเกจที่ให้เวลาตอบกลับกรณีวิกฤตธุรกิจภายใน 15 นาที พร้อม Dedicated Technical Account Manager ประจำทีม',
    relatedTermIds: ['tam'],
  },
];
