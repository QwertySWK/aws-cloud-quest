import type { BossQuestion } from '../../types/course';

export const MODULE_3_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm3-boss-1',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'บริษัทมีกลุ่มลูกค้าหลักอยู่ในประเทศไทยและเอเชียตะวันออกเฉียงใต้ และต้องการให้หน้าเว็บตอบสนองไวที่สุดโดยไม่มีข้อจำกัดกฎหมายข้ามประเทศ',
    questionTh: 'ปัจจัยใดที่ช่วยตัดสินใจเลือก Region ไทยหรือสิงคโปร์ได้ชัดที่สุด?',
    options: [
      'Proximity & Low Latency เพื่อให้อยู่ใกล้ผู้ใช้มากที่สุด',
      'Data Governance & Compliance ตามกฎหมายยุโรป (GDPR)',
      'Service Availability เพื่อทดลองบริการใหม่ที่เปิดเฉพาะฝั่งอเมริกา',
      'Pricing เพื่อเลือก Region ที่ราคาถูกที่สุดในโลกเสมอ',
    ],
    correctIndex: 0,
    explanationTh:
      'การเลือก Region ที่อยู่ใกล้ฐานผู้ใช้ (เช่น Thailand ap-southeast-7 หรือ Singapore ap-southeast-1) ช่วยลด Latency ทำให้เว็บตอบสนองได้เร็วที่สุด',
    relatedTermIds: ['aws-region', 'latency'],
  },
  {
    id: 'm3-boss-2',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'โรงพยาบาลในประเทศไทยมีข้อกำหนดตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA) ให้เก็บประวัติการรักษาผู้ป่วยไว้ภายในประเทศไทยเท่านั้น',
    questionTh: 'ข้อกำหนดนี้ตรงกับปัจจัยใดในการเลือก AWS Region?',
    options: [
      'Service Availability',
      'Data Governance & Compliance',
      'Proximity & Low Latency',
      'Pricing & Cost Optimization',
    ],
    correctIndex: 1,
    explanationTh:
      'Data Governance & Compliance คือกฎหมายหรือข้อบังคับเรื่องสถานที่เก็บข้อมูล (เช่น PDPA ในไทยหรือ GDPR ในยุโรป) ซึ่งมักเป็นปัจจัยแรกสุดในการเลือก AWS Region',
    relatedTermIds: ['data-residency', 'aws-region'],
  },
  {
    id: 'm3-boss-3',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'สถาปนิกคลาวด์กำลังอธิบายโครงสร้างภายในของ 1 AWS Region ให้ทีมพัฒนาฟัง',
    questionTh: 'ข้อใดอธิบายความสัมพันธ์ของ Region กับ Availability Zone ได้ถูกต้อง?',
    options: [
      '1 Availability Zone ประกอบด้วยหลาย Regions รวมกัน',
      '1 Region ประกอบด้วยหลาย Availability Zones ที่แยกไฟฟ้าและเน็ตเวิร์กอิสระจากกัน',
      'Availability Zone คือชื่อเรียกอีกแบบของ Edge Location',
      'Data Center ทุกแห่งใน Region ใช้หม้อแปลงไฟฟ้าชุดเดียวกัน',
    ],
    correctIndex: 1,
    explanationTh:
      'แต่ละ AWS Region ประกอบด้วยหลาย Availability Zones (มาตรฐานยุคใหม่อย่างน้อย 3 AZs) ซึ่งแต่ละ AZ มี Data Center, ไฟฟ้า และเน็ตเวิร์กแยกอิสระเพื่อป้องกันเหตุขัดข้องพร้อมกัน',
    relatedTermIds: ['aws-region', 'availability-zone'],
  },
  {
    id: 'm3-boss-4',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'เว็บจองตั๋วคอนเสิร์ตต้องการให้ระบบยังเปิดขายตั๋วต่อได้ทันทีแม้ Data Center แห่งหนึ่งใน Region สิงคโปร์จะเกิดไฟดับ',
    questionTh: 'ควรออกแบบการวางระบบแบบใด?',
    options: [
      'วาง Server ทั้งหมดไว้ใน AZ เดียวแต่เพิ่มสเปกเครื่องให้แรงขึ้น',
      'กระจายแอปพลิเคชันไว้หลาย Availability Zones (Multi-AZ)',
      'เปิดใช้งาน Amazon CloudFront แต่ยังวางเว็บเซิร์ฟเวอร์ไว้ใน AZ เดียว',
      'ย้ายไฟล์ทั้งหมดไปเก็บใน Edge Location แทนการรันใน Region',
    ],
    correctIndex: 1,
    explanationTh:
      'การออกแบบแบบ Multi-AZ (วางแอปอย่างน้อย 2 AZs ใน Region เดียวกัน) ช่วยให้ได้ High Availability แม้ AZ หนึ่งล่ม ระบบยังทำงานต่อได้ทันที',
    relatedTermIds: ['availability-zone', 'high-availability'],
  },
  {
    id: 'm3-boss-5',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'แพลตฟอร์มสตรีมมิงมีเซิร์ฟเวอร์หลักอยู่ที่อเมริกา แต่ต้องการให้ผู้ชมในไทย ญี่ปุ่น และยุโรปเปิดดูวิดีโอได้ลื่นไม่กระตุก',
    questionTh: 'โครงสร้างและบริการใดช่วยแคชคอนเทนต์ไว้ใกล้ผู้ชมทั่วโลก?',
    options: [
      'Edge Locations ร่วมกับ Amazon CloudFront',
      'Availability Zones ร่วมกับ Amazon Route 53',
      'AWS Direct Connect ร่วมกับ Amazon VPC',
      'Multi-AZ Deployment ร่วมกับ Elastic Load Balancing',
    ],
    correctIndex: 0,
    explanationTh:
      'Amazon CloudFront ใช้เครือข่าย Edge Locations ทั่วโลกในการแคชไฟล์วิดีโอและรูปภาพไว้ใกล้ตัวผู้ใช้ ช่วยลด Latency ลงอย่างมาก',
    relatedTermIds: ['edge-location', 'amazon-cloudfront', 'latency'],
  },
  {
    id: 'm3-boss-6',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'บริษัทต้องการบริการ DNS บน Cloud ที่ช่วยแปลงชื่อโดเมนเว็บไซต์เป็น IP Address และนำทางผู้ใช้ไปยังปลายทางที่เร็วที่สุดผ่าน Edge Locations',
    questionTh: 'บริการใดของ AWS ที่ทำหน้าที่นี้?',
    options: [
      'Amazon CloudFront',
      'Amazon Route 53',
      'Amazon VPC',
      'AWS Direct Connect',
    ],
    correctIndex: 1,
    explanationTh:
      'Amazon Route 53 คือบริการ DNS บน AWS ที่ทำงานบนเครือข่าย Edge Locations ทั่วโลก',
    relatedTermIds: ['amazon-route53', 'edge-location'],
  },
  {
    id: 'm3-boss-7',
    sectionRef: 'Section 3.2',
    scenarioTh:
      'ทีมพัฒนาต้องการเชื่อมต่อโดเมนบริษัทและกระจายไฟล์เว็บไซต์ผ่านเครือข่ายของ AWS',
    questionTh: 'บริการ Amazon Route 53 และ Amazon CloudFront อยู่ในหมวดหมู่ใด?',
    options: ['Compute', 'Storage', 'Networking', 'Database'],
    correctIndex: 2,
    explanationTh:
      'Amazon Route 53, Amazon CloudFront และ Amazon VPC จัดอยู่ในกลุ่ม Networking ของ AWS สำหรับจัดการเครือข่าย DNS และกระจายคอนเทนต์',
    relatedTermIds: ['amazon-route53', 'amazon-cloudfront'],
  },
  {
    id: 'm3-boss-8',
    sectionRef: 'Section 3.2',
    scenarioTh:
      'ทีมไอทีต้องการบันทึกประวัติการเรียก API ทั้งหมดในบัญชี AWS เพื่อติดตามการใช้งานและตรวจสอบย้อนหลัง',
    questionTh: 'บริการ AWS CloudTrail จัดอยู่ในหมวดหมู่ใดของ AWS?',
    options: ['Storage', 'Management & Monitoring', 'Database', 'Compute'],
    correctIndex: 1,
    explanationTh:
      'AWS CloudTrail และ Amazon CloudWatch อยู่ในกลุ่ม Management & Monitoring สำหรับติดตาม บันทึก และเฝ้าระวังการทำงานของระบบ',
    relatedTermIds: ['aws-cloudtrail'],
  },
  {
    id: 'm3-boss-9',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'แพลตฟอร์มการเงินระดับโลกต้องการแผน Disaster Recovery ที่ทำให้ระบบยังทำงานต่อได้แม้เกิดภัยพิบัติใหญ่จน AWS Region แห่งหนึ่งใช้งานไม่ได้ทั้งพื้นที่',
    questionTh: 'ควรออกแบบสถาปัตยกรรมโครงสร้างพื้นฐานแบบใด?',
    options: [
      'เพิ่มสเปกเครื่อง EC2 ใน Availability Zone เดียว',
      'วางระบบกระจายหลาย Availability Zones ใน Region เดียว',
      'กระจายระบบและสำรองข้อมูลข้ามหลาย AWS Regions',
      'เปิดแคชหน้าเว็บไว้ที่ Edge Locations เพิ่มเติม',
    ],
    correctIndex: 2,
    explanationTh:
      'Multi-AZ ช่วยกันเหตุขัดข้องระดับ Data Center ภายใน Region เดียว แต่หากต้องการรับมือภัยพิบัติระดับภูมิภาคทั้ง Region ต้องออกแบบแบบ Multi-Region แยกข้ามพื้นที่ทางภูมิศาสตร์',
    relatedTermIds: ['aws-region', 'availability-zone', 'high-availability'],
  },
  {
    id: 'm3-boss-10',
    sectionRef: 'Section 3.2',
    scenarioTh:
      'แอปพลิเคชันต้องการรันโค้ดย่อขนาดรูปภาพอัตโนมัติทันทีเมื่อมีผู้ใช้อัปโหลดไฟล์ โดยไม่ต้องเปิดเครื่อง Server ทิ้งไว้และจ่ายเงินเฉพาะเวลาที่โค้ดทำงานจริง',
    questionTh: 'บริการ Compute ใดของ AWS ที่เหมาะกับงานนี้ที่สุด?',
    options: ['Amazon EC2', 'AWS Lambda', 'Amazon EBS', 'Amazon RDS'],
    correctIndex: 1,
    explanationTh:
      'AWS Lambda เป็นบริการ Serverless Compute ที่รันโค้ดตามเหตุการณ์โดยไม่ต้องดูแลเครื่อง Server และคิดค่าใช้จ่ายเฉพาะจำนวนครั้งและเวลาที่โค้ดทำงานจริง',
    relatedTermIds: ['pay-as-you-go', 'on-demand'],
  },
  {
    id: 'm3-boss-11',
    sectionRef: 'Section 3.2',
    scenarioTh:
      'บริษัทสื่อออนไลน์ต้องการพื้นที่เก็บไฟล์ภาพและวิดีโอหลายล้านไฟล์ที่ทนทานสูงมาก สามารถขยายความจุได้ไม่จำกัด และเข้าถึงผ่านอินเทอร์เน็ตได้โดยตรง',
    questionTh: 'บริการ Storage ใดของ AWS ที่ออกแบบมาเพื่อโจทย์นี้?',
    options: ['Amazon EBS', 'Amazon S3', 'Amazon RDS', 'Amazon VPC'],
    correctIndex: 1,
    explanationTh:
      'Amazon S3 เป็น Object Storage ที่ให้ความทนทานสูงมาก ขยายพื้นที่อัตโนมัติ เหมาะกับการเก็บไฟล์ภาพ วิดีโอ และไฟล์สื่อจำนวนมหาศาลพร้อมกระจายผ่าน CloudFront',
    relatedTermIds: ['high-availability', 'amazon-cloudfront'],
  },
  {
    id: 'm3-boss-12',
    sectionRef: 'Section 3.2',
    scenarioTh:
      'เกมมือถือออนไลน์ที่มีผู้เล่นพร้อมกันทั่วโลกต้องการฐานข้อมูล NoSQL แบบ Key-Value ที่ดูแลจัดการให้อัตโนมัติและตอบสนองไวระดับมิลลิวินาที',
    questionTh: 'บริการ Database ใดของ AWS ที่ตอบโจทย์นี้ที่สุด?',
    options: ['Amazon RDS', 'Amazon DynamoDB', 'Amazon S3', 'Amazon Redshift'],
    correctIndex: 1,
    explanationTh:
      'Amazon DynamoDB เป็นฐานข้อมูล NoSQL แบบ Fully Managed ที่ให้ความเร็วสม่ำเสมอระดับ Single-Digit Millisecond Latency และรองรับการขยายตัวขนาดใหญ่ได้ดีเยี่ยม',
    relatedTermIds: ['latency', 'high-availability'],
  },
];
