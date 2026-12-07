import type { BossQuestion } from '../../types/course';

export const MODULE_2_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm2-boss-1',
    sectionRef: 'Section 2.1',
    scenarioTh:
      'บริษัทมีแอปพลิเคชันที่รันบน Amazon EC2 ตลอด 24 ชั่วโมงอย่างสม่ำเสมอเป็นเวลา 3 ปี และต้องการลดค่า Compute ให้มากที่สุดโดยไม่เสี่ยงถูกเรียกคืนเครื่องกลางคัน',
    questionTh: 'ควรเลือกโมเดลคิดราคา EC2 แบบใด?',
    options: [
      'On-Demand Instances',
      'Savings Plans หรือ Reserved Instances',
      'Spot Instances',
      'AWS Free Tier',
    ],
    correctIndex: 1,
    explanationTh:
      'Savings Plans หรือ Reserved Instances เหมาะกับระบบที่รันต่อเนื่อง 1–3 ปี ช่วยลดค่า Compute ได้สูงสุด ~72% โดยไม่เสี่ยงถูกเรียกคืนเครื่องเหมือน Spot Instances',
    relatedTermIds: ['cost-drivers'],
  },
  {
    id: 'm2-boss-2',
    sectionRef: 'Section 2.1',
    scenarioTh:
      'ทีมนักศึกษาอยากลองคำนวณงบประมาณรายเดือนล่วงหน้าก่อนจะไปกดสร้าง EC2 และฐานข้อมูล RDS จริงบน AWS',
    questionTh: 'ควรใช้เครื่องมือใดของ AWS ในการประเมินราคาล่วงหน้า?',
    options: [
      'AWS Cost Explorer',
      'AWS Pricing Calculator',
      'AWS Budgets',
      'AWS Cost & Usage Report',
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
      'Total Cost of Ownership (TCO)',
      'Volume Discount Tiering',
      'Cost Allocation Tagging',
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
    questionTh: 'ฟีเจอร์ใดของ AWS Organizations ที่ตอบโจทย์นี้?',
    options: [
      'Service Control Policies (SCP)',
      'Consolidated Billing',
      'AWS Cost Explorer',
      'AWS Budgets',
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
    questionTh: 'ควรใช้ฟีเจอร์ใดใน AWS Organizations เพื่อคุมสิทธิ์ระดับบัญชี?',
    options: [
      'Consolidated Billing',
      'Service Control Policies (SCP)',
      'AWS Budgets',
      'AWS Trusted Advisor',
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
      'AWS Cost Explorer',
      'AWS Cost & Usage Report',
      'AWS Pricing Calculator',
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
    questionTh: 'เครื่องมือใดเหมาะที่สุดสำหรับดูกราฟวิเคราะห์ย้อนหลัง?',
    options: [
      'AWS Pricing Calculator',
      'AWS Cost Explorer',
      'AWS Budgets',
      'AWS Cost & Usage Report',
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
      'บริษัทอีคอมเมิร์ซรันระบบ Production สำคัญ ต้องการซัพพอร์ต 24/7 เวลาตอบกลับวิกฤตไม่เกิน 30 นาที พร้อมทีม TAM แบบแชร์ (Pooled TAMs) ในงบที่ย่อมเยากว่า Enterprise',
    questionTh: 'ควรเลือก AWS Support Plan แพ็กเกจใด?',
    options: ['Developer', 'Business', 'Enterprise On-Ramp', 'Enterprise'],
    correctIndex: 2,
    explanationTh:
      'AWS Enterprise On-Ramp ให้เวลาตอบกลับวิกฤตธุรกิจ < 30 นาที พร้อม Pooled TAMs และ Full Trusted Advisor ส่วน Enterprise จะได้ < 15 นาทีและ Dedicated TAM',
    relatedTermIds: ['tam'],
  },
  {
    id: 'm2-boss-9',
    sectionRef: 'Section 2.1',
    scenarioTh:
      'สตาร์ทอัพสื่อออนไลน์อัปโหลดไฟล์วิดีโอขนาด 5 TB จากออฟฟิศขึ้น Amazon S3 และสตรีมวิดีโอออกไปยังผู้ชมผ่านอินเทอร์เน็ตอีก 2 TB ต่อเดือน',
    questionTh: 'กิจกรรมด้าน Data Transfer ใดที่ทำให้เกิดค่าใช้จ่ายหลักบน AWS?',
    options: [
      'Inbound Data Transfer จากอินเทอร์เน็ตเข้าสู่ AWS',
      'Outbound Data Transfer จาก AWS ออกสู่อินเทอร์เน็ต',
      'Data Transfer ภายใน Availability Zone เดียวกัน',
      'การอัปโหลดไฟล์ผ่าน AWS Management Console',
    ],
    correctIndex: 1,
    explanationTh:
      'โดยทั่วไป AWS ไม่คิดค่าใช้จ่ายสำหรับข้อมูลขาเข้า Inbound Data Transfer แต่จะคิดค่าบริการจาก Outbound Data Transfer ที่ส่งออกสู่อินเทอร์เน็ตเป็นหนึ่งใน 3 Cost Drivers หลัก',
    relatedTermIds: ['cost-drivers'],
  },
  {
    id: 'm2-boss-10',
    sectionRef: 'Section 2.2',
    scenarioTh:
      'ทีมไอทีเปรียบเทียบค่าซื้อเครื่อง Server ตั้งเองกับค่าเช่า AWS แล้วเห็นว่าซื้อเครื่องเองถูกกว่า เพราะคำนวณเฉพาะราคาฮาร์ดแวร์ตั้งต้นเท่านั้น',
    questionTh: 'ต้นทุนแฝงใดที่ต้องนำมารวมด้วยเพื่อให้การเทียบ TCO ครบถ้วน?',
    options: [
      'ค่าไฟ ค่าแอร์ พื้นที่ห้อง Server และค่าจ้างทีมดูแลระบบ',
      'ส่วนลด Volume Discount จาก Consolidated Billing',
      'ค่าธรรมเนียมการใช้งาน AWS Pricing Calculator',
      'ค่าโควตา AWS Free Tier ในช่วง 12 เดือนแรก',
    ],
    correctIndex: 0,
    explanationTh:
      'การวิเคราะห์ TCO ที่ถูกต้องต้องรวมต้นทุนแฝงของ On-Premises ทั้งหมด เช่น ค่าไฟฟ้า ระบบทำความเย็น ค่าเช่าพื้นที่ และการดูแลรักษาตลอดอายุการใช้งาน ไม่ใช่ดูแค่ราคาเครื่อง',
    relatedTermIds: ['tco', 'capex', 'opex'],
  },
  {
    id: 'm2-boss-11',
    sectionRef: 'Section 2.4',
    scenarioTh:
      'ฝ่ายบัญชีและทีม Data Analytics ต้องการไฟล์รายงานค่าใช้จ่ายที่ละเอียดที่สุดระดับรายชั่วโมง ส่งออกลง Amazon S3 เพื่อนำไปวิเคราะห์ต่อด้วยเครื่องมือ BI',
    questionTh: 'ควรเปิดใช้งานเครื่องมือใดของ AWS สำหรับงานนี้?',
    options: [
      'AWS Cost Explorer',
      'AWS Budgets',
      'AWS Cost & Usage Report',
      'AWS Pricing Calculator',
    ],
    correctIndex: 2,
    explanationTh:
      'AWS Cost & Usage Report เป็นชุดข้อมูลค่าใช้จ่ายและการใช้งานที่ละเอียดที่สุดของ AWS สามารถส่งออกเป็นไฟล์ CSV หรือ Parquet ลง S3 เพื่อนำไปวิเคราะห์เชิงลึกได้',
    relatedTermIds: ['aws-cur', 'aws-cost-explorer'],
  },
  {
    id: 'm2-boss-12',
    sectionRef: 'Section 2.5',
    scenarioTh:
      'บริษัทมีระบบ Production รันอยู่บน AWS และต้องการแพ็กเกจ Support ที่คุ้มค่าที่สุดโดยมีทีมช่วยเหลือ 24/7 และตอบกลับภายใน 1 ชั่วโมงเมื่อระบบ Production ล่ม',
    questionTh: 'ควรเลือก AWS Support Plan แพ็กเกจใด?',
    options: ['Basic', 'Developer', 'Business', 'Enterprise'],
    correctIndex: 2,
    explanationTh:
      'AWS Business Support เป็นแพ็กเกจที่คุ้มค่าที่สุดที่ให้การช่วยเหลือทางเทคนิค 24/7 และเวลาตอบกลับ < 1 ชั่วโมงสำหรับเหตุระบบ Production ล่ม โดยไม่ต้องจ่ายสูงเท่า Enterprise',
    relatedTermIds: ['tam'],
  },
];
