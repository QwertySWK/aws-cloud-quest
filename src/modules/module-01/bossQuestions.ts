import type { BossQuestion } from '../../types/course';

export const MODULE_1_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm1-boss-1',
    sectionRef: 'Section 1.1',
    scenarioTh:
      'บริษัท Startup กำลังพัฒนาแอปใหม่และอยากเช่าทรัพยากรไอทีผ่านอินเทอร์เน็ตที่เปิด-ปิดได้ทันที โดยจ่ายเงินตามจำนวนชั่วโมงที่ใช้งานจริงเท่านั้น',
    questionTh: 'แนวคิดนี้ตรงกับนิยามของคำใดมากที่สุด?',
    options: [
      'On-Premises Private Cloud',
      'Cloud Computing',
      'Colocation Data Center',
      'Dedicated Physical Hosting',
    ],
    correctIndex: 1,
    explanationTh:
      'Cloud Computing คือการส่งมอบทรัพยากรไอทีแบบ On-Demand ผ่านอินเทอร์เน็ตพร้อมการคิดเงินแบบ Pay-as-you-go จ่ายตามจริง',
    relatedTermIds: ['cloud-computing', 'on-demand', 'pay-as-you-go'],
  },
  {
    id: 'm1-boss-2',
    sectionRef: 'Section 1.1',
    scenarioTh:
      'ทีมนักพัฒนาต้องการควบคุม OS, Firewall และติดตั้งซอฟต์แวร์เองทั้งหมด แต่ไม่อยากซื้อเครื่อง Server จริงหรือดูแลห้องแอร์เอง',
    questionTh: 'โมเดลบริการ Cloud แบบใดเหมาะกับความต้องการนี้?',
    options: ['SaaS', 'PaaS', 'IaaS', 'On-Premises Private Cloud'],
    correctIndex: 2,
    explanationTh:
      'IaaS เช่น Amazon EC2 ให้ความยืดหยุ่นและการควบคุมสูงที่สุดในกลุ่ม Cloud โดย AWS ดูแลเครื่องจริงให้ ส่วนเราจัดการ OS และ Application เอง',
    relatedTermIds: ['iaas', 'paas', 'saas'],
  },
  {
    id: 'm1-boss-3',
    sectionRef: 'Section 1.1',
    scenarioTh:
      'องค์กรขนาดใหญ่มี Database เดิมที่ต้องเก็บไว้ในห้อง Server ของบริษัทตามกฎหมาย แต่ต้องการเชื่อมต่อระบบหน้าร้านใหม่ที่รันอยู่บน AWS Cloud เข้ามาใช้งานร่วมกัน',
    questionTh: 'รูปแบบการวางระบบนี้คือ Deployment Model แบบใด?',
    options: [
      'Cloud-based Deployment',
      'Hybrid Deployment',
      'On-Premises Deployment',
      'Multi-Region Cloud Deployment',
    ],
    correctIndex: 1,
    explanationTh:
      'Hybrid Deployment คือการเชื่อมต่อทรัพยากรบน Cloud เข้ากับโครงสร้างพื้นฐานเดิมแบบ On-Premises ในองค์กร',
    relatedTermIds: ['hybrid-deployment', 'on-premises', 'cloud-based-deployment'],
  },
  {
    id: 'm1-boss-4',
    sectionRef: 'Section 1.2',
    scenarioTh:
      'เว็บขายของออนไลน์มีคนเข้าใช้งานพุ่งสูงขึ้น 10 เท่าเฉพาะช่วงแคมเปญ 11.11 แล้วลดลงกลับสู่ปกติในวันถัดมา การใช้ AWS ช่วยให้ไม่ต้องซื้อ Server ราคาแพงมารอรับแค่วันเดียวต่อปี',
    questionTh: 'สถานการณ์นี้สะท้อนข้อได้เปรียบของ Cloud ข้อใดชัดที่สุด?',
    options: [
      'Stop Guessing Capacity & Trade CapEx for OpEx',
      'Benefit from Massive Economies of Scale',
      'Go Global in Minutes',
      'Stop Spending Money Running Datacenters',
    ],
    correctIndex: 0,
    explanationTh:
      'Cloud เปลี่ยนจากการจ่ายก้อนใหญ่ล่วงหน้า CapEx เป็นจ่ายตามจริง OpEx และไม่ต้องเดาขนาดเครื่องล่วงหน้า เพราะระบบขยาย-หดได้ตามโหลดจริง',
    relatedTermIds: ['capex', 'opex', 'elasticity'],
  },
  {
    id: 'm1-boss-5',
    sectionRef: 'Section 1.2',
    scenarioTh:
      'เพราะ AWS มีลูกค้าหลายแสนองค์กรทั่วโลกรวมกัน ทำให้สามารถซื้อฮาร์ดแวร์จำนวนมหาศาลได้ในต้นทุนที่ต่ำลง แล้วลดราคาค่าบริการให้ลูกค้าทุกคน',
    questionTh: 'ข้อได้เปรียบนี้ตรงกับข้อใดใน 6 Advantages of Cloud?',
    options: [
      'Increase Speed and Agility',
      'Benefit from Massive Economies of Scale',
      'Go Global in Minutes',
      'Stop Guessing Capacity',
    ],
    correctIndex: 1,
    explanationTh:
      'Economies of Scale คือการที่ AWS รวมปริมาณการใช้งานของลูกค้าจำนวนมาก ทำให้ต้นทุนต่อหน่วยถูกลงกว่าการที่แต่ละบริษัทไปซื้อเครื่องเอง',
    relatedTermIds: ['economies-of-scale'],
  },
  {
    id: 'm1-boss-6',
    sectionRef: 'Section 1.3',
    scenarioTh:
      'นักพัฒนาแอป Python ต้องการให้โค้ดในแอปพลิเคชันสามารถอัปโหลดรูปภาพโปรไฟล์ของผู้ใช้ขึ้นไปยัง Amazon S3 ได้โดยตรงจากภายในตัวโค้ดโปรแกรม',
    questionTh: 'ควรเลือกวิธีเชื่อมต่อกับ AWS แบบใด?',
    options: [
      'AWS Management Console',
      'AWS SDK',
      'AWS CLI',
      'AWS CloudShell',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS SDK เช่น Boto3 สำหรับ Python คือชุดไลบรารีที่ทำให้โค้ดแอปพลิเคชันสั่งงานบริการ AWS ได้โดยตรงจากในโปรแกรม',
    relatedTermIds: ['aws-sdk', 'aws-cli', 'aws-console'],
  },
  {
    id: 'm1-boss-7',
    sectionRef: 'Section 1.4',
    scenarioTh:
      'บริษัทกำลังวางแผนย้ายระบบขึ้น Cloud ด้วย AWS CAF โดยฝ่ายบุคคลและผู้บริหารกำลังวางแผนอบรมทักษะ Cloud ให้พนักงานและปรับวัฒนธรรมการทำงานในองค์กร',
    questionTh: 'งานส่วนนี้อยู่ในมุมมองใดของ AWS CAF?',
    options: [
      'Governance Perspective',
      'Operations Perspective',
      'People Perspective',
      'Business Perspective',
    ],
    correctIndex: 2,
    explanationTh:
      'People Perspective อยู่ในฝั่ง Business Capabilities ของ AWS CAF ซึ่งโฟกัสเรื่องการพัฒนาทักษะคนและการปรับเปลี่ยนองค์กรให้พร้อมสำหรับ Cloud',
    relatedTermIds: ['aws-caf', 'caf-business-perspectives'],
  },
  {
    id: 'm1-boss-8',
    sectionRef: 'Section 1.4',
    scenarioTh:
      'ในกรอบแนวคิด AWS CAF มีการแบ่งมุมมองออกเป็น 2 ฝั่ง คือ Business Capabilities และ Technical Capabilities',
    questionTh: 'ข้อใดคือ 3 มุมมองฝั่ง Technical Capabilities ทั้งหมด?',
    options: [
      'Business, People, Governance',
      'Platform, Security, Operations',
      'Platform, Governance, Operations',
      'Business, Security, Platform',
    ],
    correctIndex: 1,
    explanationTh:
      'ฝั่ง Technical Capabilities ของ AWS CAF ประกอบด้วย Platform, Security และ Operations ส่วนฝั่ง Business คือ Business, People และ Governance',
    relatedTermIds: ['caf-technical-perspectives', 'caf-business-perspectives'],
  },
  {
    id: 'm1-boss-9',
    sectionRef: 'Section 1.1',
    scenarioTh:
      'ทีมนักพัฒนาเว็บอยากอัปโหลดโค้ดแอปพลิเคชันขึ้นไปรันบน AWS Elastic Beanstalk ทันที โดยให้ AWS จัดการเครื่อง Server, OS และแพตช์ระบบให้ทั้งหมด',
    questionTh: 'โมเดลบริการ Cloud แบบใดตรงกับลักษณะงานนี้?',
    options: ['IaaS', 'PaaS', 'SaaS', 'On-Premises Private Cloud'],
    correctIndex: 1,
    explanationTh:
      'PaaS เช่น AWS Elastic Beanstalk ช่วยจัดการทั้ง Hardware และ OS ให้ทั้งหมด ทีมพัฒนาจึงโฟกัสที่การเขียนโค้ดและจัดการข้อมูลของแอปได้เลย',
    relatedTermIds: ['paas', 'iaas', 'saas'],
  },
  {
    id: 'm1-boss-10',
    sectionRef: 'Section 1.2',
    scenarioTh:
      'ทีมผลิตภัณฑ์อยากทดลองฟีเจอร์ AI ใหม่ จึงเปิดเครื่องทดสอบบน AWS ได้ภายใน 5 นาที แทนที่จะรอจัดซื้อ Server เป็นเดือน ทำให้ลองผิดลองถูกและออกฟีเจอร์ได้ไวขึ้นมาก',
    questionTh: 'สถานการณ์นี้สะท้อนข้อได้เปรียบของ Cloud ข้อใดมากที่สุด?',
    options: [
      'Benefit from Massive Economies of Scale',
      'Increase Speed and Agility',
      'Go Global in Minutes',
      'Trade Fixed Expense for Variable Expense',
    ],
    correctIndex: 1,
    explanationTh:
      'Increase Speed and Agility คือความคล่องตัวที่ทำให้เปิดทรัพยากรทดลองไอเดียใหม่ได้ภายในไม่กี่นาที ช่วยลดต้นทุนและเวลาในการพัฒนานวัตกรรม',
    relatedTermIds: ['agility', 'on-demand'],
  },
  {
    id: 'm1-boss-11',
    sectionRef: 'Section 1.3',
    scenarioTh:
      'ผู้ดูแลระบบต้องการเขียน Shell Script รันใน Terminal เพื่อสั่งเปิด-ปิดเครื่อง EC2 50 เครื่องและสำรองข้อมูลซ้ำๆ ทุกคืนแบบอัตโนมัติ',
    questionTh: 'ควรเลือกเครื่องมือเชื่อมต่อกับ AWS แบบใด?',
    options: [
      'AWS Management Console',
      'AWS CLI',
      'AWS SDK',
      'AWS CloudFormation',
    ],
    correctIndex: 1,
    explanationTh:
      'AWS CLI ออกแบบมาสำหรับสั่งงานบริการ AWS ผ่านคำสั่งใน Terminal และเขียนสคริปต์ทำงานซ้ำๆ แบบอัตโนมัติได้รวดเร็วกว่าการคลิกผ่านหน้าเว็บ',
    relatedTermIds: ['aws-cli', 'aws-console', 'aws-sdk'],
  },
  {
    id: 'm1-boss-12',
    sectionRef: 'Section 1.4',
    scenarioTh:
      'ระหว่างวางแผนย้ายองค์กรขึ้น Cloud ด้วย AWS CAF ฝ่ายการเงินและฝ่ายตรวจสอบกำลังกำหนดกรอบคุมงบประมาณ การบริหารความเสี่ยง และการวัดผลประโยชน์ทางธุรกิจ',
    questionTh: 'งานส่วนนี้จัดอยู่ในมุมมองใดของ AWS CAF?',
    options: [
      'Governance Perspective',
      'Platform Perspective',
      'Operations Perspective',
      'People Perspective',
    ],
    correctIndex: 0,
    explanationTh:
      'Governance Perspective อยู่ในฝั่ง Business Capabilities ของ AWS CAF มีหน้าที่กำกับดูแลงบประมาณ การบริหารความเสี่ยง และนโยบายการย้ายขึ้น Cloud ขององค์กร',
    relatedTermIds: ['aws-caf', 'caf-business-perspectives'],
  },
];
