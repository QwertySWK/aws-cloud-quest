import type { BossQuestion } from '../../types/course';

export const MODULE_1_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm1-boss-1',
    sectionRef: 'Section 1.1',
    scenarioTh:
      'บริษัท Startup กำลังพัฒนาแอปใหม่และอยากเช่าทรัพยากรไอทีผ่านอินเทอร์เน็ตที่เปิด-ปิดได้ทันที โดยจ่ายเงินตามจำนวนชั่วโมงที่ใช้งานจริงเท่านั้น',
    questionTh: 'แนวคิดนี้ตรงกับนิยามของคำใดมากที่สุด?',
    options: [
      'Traditional On-Premises Hardware',
      'Cloud Computing — On-Demand & Pay-as-you-go',
      'Capital Expenditure Model',
      'Fixed Capacity Provisioning',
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
    questionTh: 'โมเดลบริการ Cloud แบบใดที่ให้ความยืดหยุ่นและการควบคุมระดับนี้?',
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
    questionTh: 'รูปแบบการวางระบบนี้เรียกว่า Deployment Model แบบใด?',
    options: [
      'Cloud-based Deployment',
      'Hybrid Deployment',
      'On-Premises Deployment',
      'Serverless Deployment',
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
    questionTh: 'สถานการณ์นี้สะท้อนข้อดีของ Cloud ข้อใดชัดเจนที่สุด?',
    options: [
      'Trade CapEx for OpEx และ Stop Guessing Capacity',
      'Go Global in Minutes เพียงอย่างเดียว',
      'จ่ายเงินลงทุนก้อนใหญ่ล่วงหน้าเพื่อให้ได้เครื่องแรงขึ้น',
      'เพิ่มภาระการดูแลห้อง Datacenter ด้วยตัวเอง',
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
    questionTh: 'ข้อได้เปรียบนี้เรียกว่าอะไรใน 6 Advantages of Cloud Computing?',
    options: [
      'Increase Speed and Agility',
      'Benefit from Massive Economies of Scale',
      'Go Global in Minutes',
      'Stop Spending Money Running Datacenters',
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
    questionTh: 'ควรเลือกใช้วิธีเชื่อมต่อกับ AWS แบบใด?',
    options: [
      'AWS Management Console',
      'AWS SDK',
      'AWS Cloud Adoption Framework',
      'AWS Support Plan',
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
      'Platform Perspective',
      'Operations Perspective',
      'People Perspective',
      'Security Perspective',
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
    questionTh: 'ข้อใดต่อไปนี้คือ 3 มุมมองที่อยู่ในฝั่ง Technical Capabilities ทั้งหมด?',
    options: [
      'Business, People, Governance',
      'Platform, Security, Operations',
      'IaaS, PaaS, SaaS',
      'Console, CLI, SDK',
    ],
    correctIndex: 1,
    explanationTh:
      'ฝั่ง Technical Capabilities ของ AWS CAF ประกอบด้วย Platform, Security และ Operations ส่วนฝั่ง Business คือ Business, People และ Governance',
    relatedTermIds: ['caf-technical-perspectives', 'caf-business-perspectives'],
  },
];
