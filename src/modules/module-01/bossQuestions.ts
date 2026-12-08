import type { BossQuestion } from '../../types/course';

export const MODULE_1_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm1-boss-1',
    sectionRef: 'Section 1.1',
    scenarioTh:
      'Startup อยากเช่าทรัพยากรไอทีผ่านเน็ต เปิด-ปิดได้ทันที และจ่ายตามจริง',
    questionTh: 'แนวคิดนี้ตรงกับคำนิยามใดมากที่สุด?',
    options: [
      'On-Premises Private Cloud',
      'Cloud Computing',
      'Colocation Data Center',
      'Dedicated Physical Hosting',
    ],
    correctIndex: 1,
    explanationTh:
      'Cloud Computing คือการเช่าทรัพยากรไอทีผ่านเน็ตแบบ On-Demand และจ่ายตามจริง',
    relatedTermIds: ['cloud-computing', 'on-demand', 'pay-as-you-go'],
  },
  {
    id: 'm1-boss-2',
    sectionRef: 'Section 1.1',
    scenarioTh:
      'ทีมอยากคุม OS และลงโปรแกรมเองทั้งหมด แต่ไม่อยากซื้อเครื่องหรือดูแลแอร์',
    questionTh: 'โมเดลบริการ Cloud แบบใดเหมาะกับงานนี้?',
    options: ['SaaS', 'PaaS', 'IaaS', 'On-Premises Private Cloud'],
    correctIndex: 2,
    explanationTh:
      'IaaS เช่น EC2 ให้ AWS ดูแลเครื่องจริง ส่วนเราเลือก OS และลงโปรแกรมเอง',
    relatedTermIds: ['iaas', 'paas', 'saas'],
  },
  {
    id: 'm1-boss-3',
    sectionRef: 'Section 1.1',
    scenarioTh:
      'บริษัทต้องเก็บ Database เดิมไว้ในตึก แต่เชื่อมเว็บใหม่บน AWS มาใช้ร่วมกัน',
    questionTh: 'การวางระบบแบบนี้คือ Deployment Model แบบใด?',
    options: [
      'Cloud-based Deployment',
      'Hybrid Deployment',
      'On-Premises Deployment',
      'Multi-Region Cloud Deployment',
    ],
    correctIndex: 1,
    explanationTh:
      'Hybrid Deployment คือการเชื่อมระบบบน Cloud เข้ากับเครื่องเดิมในองค์กร',
    relatedTermIds: ['hybrid-deployment', 'on-premises', 'cloud-based-deployment'],
  },
  {
    id: 'm1-boss-4',
    sectionRef: 'Section 1.2',
    scenarioTh:
      'เว็บคนเข้าพุ่ง 10 เท่าแค่วัน 11.11 บน AWS เลยไม่ต้องซื้อเครื่องรอทั้งปี',
    questionTh: 'สถานการณ์นี้ตรงกับข้อได้เปรียบของ Cloud ข้อใด?',
    options: [
      'Stop Guessing Capacity & Trade CapEx for OpEx',
      'Benefit from Massive Economies of Scale',
      'Go Global in Minutes',
      'Stop Spending Money Running Datacenters',
    ],
    correctIndex: 0,
    explanationTh:
      'Cloud เปลี่ยนจาก CapEx เป็นจ่ายตามจริง OpEx และขยาย-หดเครื่องได้ตามโหลด',
    relatedTermIds: ['capex', 'opex', 'elasticity'],
  },
  {
    id: 'm1-boss-5',
    sectionRef: 'Section 1.2',
    scenarioTh:
      'AWS มีลูกค้าทั่วโลก จึงซื้อเครื่องล็อตใหญ่ได้ถูกและลดราคาให้ลูกค้าทุกคน',
    questionTh: 'ข้อได้เปรียบนี้ตรงกับข้อใดใน 6 Advantages?',
    options: [
      'Increase Speed and Agility',
      'Benefit from Massive Economies of Scale',
      'Go Global in Minutes',
      'Stop Guessing Capacity',
    ],
    correctIndex: 1,
    explanationTh:
      'Economies of Scale รวมยอดใช้จากลูกค้าทั่วโลก ทำให้ต้นทุนต่อหน่วยถูกลงมาก',
    relatedTermIds: ['economies-of-scale'],
  },
  {
    id: 'm1-boss-6',
    sectionRef: 'Section 1.3',
    scenarioTh:
      'นักพัฒนา Python อยากให้โค้ดในแอปอัปโหลดรูปผู้ใช้ขึ้น Amazon S3 โดยตรง',
    questionTh: 'ควรเลือกเชื่อมต่อกับ AWS ผ่านช่องทางใด?',
    options: [
      'AWS Management Console',
      'AWS SDK',
      'AWS CLI',
      'AWS CloudShell',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS SDK เช่น Boto3 เป็นไลบรารีที่ช่วยให้โค้ดในแอปสั่งงาน AWS ได้โดยตรง',
    relatedTermIds: ['aws-sdk', 'aws-cli', 'aws-console'],
  },
  {
    id: 'm1-boss-7',
    sectionRef: 'Section 1.4',
    scenarioTh:
      'ในแผนย้ายขึ้น Cloud ด้วย AWS CAF ฝ่ายบุคคลกำลังอบรมทักษะ Cloud ให้พนักงาน',
    questionTh: 'งานส่วนนี้อยู่ในมุมมองใดของ AWS CAF?',
    options: [
      'Governance Perspective',
      'Operations Perspective',
      'People Perspective',
      'Business Perspective',
    ],
    correctIndex: 2,
    explanationTh:
      'People Perspective อยู่ในฝั่ง Business เน้นพัฒนาทักษะและวัฒนธรรมคนในทีม',
    relatedTermIds: ['aws-caf', 'caf-business-perspectives'],
  },
  {
    id: 'm1-boss-8',
    sectionRef: 'Section 1.4',
    scenarioTh:
      'AWS CAF แบ่งมุมมองการวางแผนเป็น 2 ฝั่ง คือ Business และ Technical',
    questionTh: 'ข้อใดคือ 3 มุมมองฝั่ง Technical Capabilities?',
    options: [
      'Business, People, Governance',
      'Platform, Security, Operations',
      'Platform, Governance, Operations',
      'Business, Security, Platform',
    ],
    correctIndex: 1,
    explanationTh:
      'ฝั่ง Technical คือ Platform, Security, Operations ส่วน Business คืออีก 3 ด้าน',
    relatedTermIds: ['caf-technical-perspectives', 'caf-business-perspectives'],
  },
  {
    id: 'm1-boss-9',
    sectionRef: 'Section 1.1',
    scenarioTh:
      'ทีมอยากอัปโหลดโค้ดขึ้น Beanstalk ทันที ให้ AWS ดูแลเครื่องและ OS ให้หมด',
    questionTh: 'โมเดลบริการ Cloud แบบใดตรงกับงานนี้?',
    options: ['IaaS', 'PaaS', 'SaaS', 'On-Premises Private Cloud'],
    correctIndex: 1,
    explanationTh:
      'PaaS เช่น Elastic Beanstalk ดูแลทั้งเครื่องและ OS ให้ทีมโฟกัสแค่โค้ดและ Data',
    relatedTermIds: ['paas', 'iaas', 'saas'],
  },
  {
    id: 'm1-boss-10',
    sectionRef: 'Section 1.2',
    scenarioTh:
      'ทีมเปิดเครื่องลอง AI บน AWS ใน 5 นาที แทนที่จะรอซื้อ Server เป็นเดือน',
    questionTh: 'สถานการณ์นี้ตรงกับข้อได้เปรียบของ Cloud ข้อใด?',
    options: [
      'Benefit from Massive Economies of Scale',
      'Increase Speed and Agility',
      'Go Global in Minutes',
      'Trade Fixed Expense for Variable Expense',
    ],
    correctIndex: 1,
    explanationTh:
      'Speed and Agility ช่วยให้เปิดทรัพยากรทดลองและออก Feature ใหม่ได้ไวขึ้นมาก',
    relatedTermIds: ['agility', 'on-demand'],
  },
  {
    id: 'm1-boss-11',
    sectionRef: 'Section 1.3',
    scenarioTh:
      'ผู้ดูแลระบบอยากเขียน Shell Script ใน Terminal สั่งเปิด-ปิด EC2 50 เครื่อง',
    questionTh: 'ควรเลือกเครื่องมือเชื่อมต่อกับ AWS แบบใด?',
    options: [
      'AWS Management Console',
      'AWS CLI',
      'AWS SDK',
      'AWS CloudFormation',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS CLI สั่งงานผ่าน Terminal เหมาะกับเขียน Script ทำงานซ้ำๆ แบบอัตโนมัติ',
    relatedTermIds: ['aws-cli', 'aws-console', 'aws-sdk'],
  },
  {
    id: 'm1-boss-12',
    sectionRef: 'Section 1.4',
    scenarioTh:
      'ในแผนย้ายขึ้น Cloud ด้วย AWS CAF ฝ่ายการเงินกำลังคุมงบและบริหารความเสี่ยง',
    questionTh: 'งานส่วนนี้อยู่ในมุมมองใดของ AWS CAF?',
    options: [
      'Governance Perspective',
      'Platform Perspective',
      'Operations Perspective',
      'People Perspective',
    ],
    correctIndex: 0,
    explanationTh:
      'Governance Perspective อยู่ในฝั่ง Business ดูแลงบประมาณและความเสี่ยงองค์กร',
    relatedTermIds: ['aws-caf', 'caf-business-perspectives'],
  },
];
