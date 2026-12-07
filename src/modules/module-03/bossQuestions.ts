import type { BossQuestion } from '../../types/course';

export const MODULE_3_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm3-boss-1',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'บริษัทมีลูกค้าหลักในไทยและอาเซียน อยากให้เว็บตอบสนองไวสุดโดยไม่มีกฎห้าม',
    questionTh: 'ปัจจัยใดสำคัญที่สุดในการเลือก Region ไทยหรือสิงคโปร์?',
    options: [
      'Proximity & Low Latency เพื่อให้อยู่ใกล้ผู้ใช้มากที่สุด',
      'Data Governance & Compliance ตามกฎหมายยุโรป (GDPR)',
      'Service Availability เพื่อทดลองบริการใหม่ที่เปิดเฉพาะฝั่งอเมริกา',
      'Pricing เพื่อเลือก Region ที่ราคาถูกที่สุดในโลกเสมอ',
    ],
    correctIndex: 0,
    explanationTh:
      'เลือก Region ใกล้ผู้ใช้ เช่น ไทย (ap-southeast-7) หรือสิงคโปร์ จะลด Latency ได้มาก',
    relatedTermIds: ['aws-region', 'latency'],
  },
  {
    id: 'm3-boss-2',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'โรงพยาบาลในไทยต้องทำตาม PDPA ที่บังคับเก็บประวัติผู้ป่วยไว้ในประเทศไทยเท่านั้น',
    questionTh: 'ข้อกำหนดนี้ตรงกับปัจจัยใดในการเลือก AWS Region?',
    options: [
      'Service Availability',
      'Data Governance & Compliance',
      'Proximity & Low Latency',
      'Pricing & Cost Optimization',
    ],
    correctIndex: 1,
    explanationTh:
      'Compliance คือกฎหมายสถานที่เก็บข้อมูล เช่น PDPA หรือ GDPR ซึ่งเป็นปัจจัยแรกสุด',
    relatedTermIds: ['data-residency', 'aws-region'],
  },
  {
    id: 'm3-boss-3',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'สถาปนิกคลาวด์กำลังอธิบายโครงสร้างภายในของ 1 AWS Region ให้ทีมพัฒนาฟัง',
    questionTh: 'ข้อใดอธิบายความสัมพันธ์ของ Region กับ AZ ได้ถูกต้อง?',
    options: [
      '1 Availability Zone ประกอบด้วยหลาย Regions รวมกัน',
      '1 Region ประกอบด้วยหลาย Availability Zones ที่แยกไฟฟ้าและเน็ตเวิร์กอิสระจากกัน',
      'Availability Zone คือชื่อเรียกอีกแบบของ Edge Location',
      'Data Center ทุกแห่งใน Region ใช้หม้อแปลงไฟฟ้าชุดเดียวกัน',
    ],
    correctIndex: 1,
    explanationTh:
      '1 Region มีหลาย AZs (อย่างน้อย 3 AZs) ที่แยกไฟและเน็ตอิสระกันระบบล่มพร้อมกัน',
    relatedTermIds: ['aws-region', 'availability-zone'],
  },
  {
    id: 'm3-boss-4',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'เว็บจองตั๋วคอนเสิร์ตอยากให้ระบบขายต่อได้ทันที แม้ศูนย์ข้อมูลหนึ่งจะเกิดไฟดับ',
    questionTh: 'ควรออกแบบการวางระบบแบบใด?',
    options: [
      'วาง Server ทั้งหมดไว้ใน AZ เดียวแต่เพิ่มสเปกเครื่องให้แรงขึ้น',
      'กระจายแอปพลิเคชันไว้หลาย Availability Zones (Multi-AZ)',
      'เปิดใช้งาน Amazon CloudFront แต่ยังวางเว็บเซิร์ฟเวอร์ไว้ใน AZ เดียว',
      'ย้ายไฟล์ทั้งหมดไปเก็บใน Edge Location แทนการรันใน Region',
    ],
    correctIndex: 1,
    explanationTh:
      'Multi-AZ วางแอปอย่างน้อย 2 AZs ใน Region เดียวกัน ให้ระบบทำงานต่อได้แม้ AZ หนึ่งล่ม',
    relatedTermIds: ['availability-zone', 'high-availability'],
  },
  {
    id: 'm3-boss-5',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'เว็บสตรีมมิงมีเซิร์ฟเวอร์อยู่อเมริกา แต่อยากให้ผู้ชมในไทยและญี่ปุ่นดูลื่นไม่กระตุก',
    questionTh: 'บริการใดช่วยแคชคอนเทนต์ไว้ใกล้ผู้ชมทั่วโลก?',
    options: [
      'Edge Locations ร่วมกับ Amazon CloudFront',
      'Availability Zones ร่วมกับ Amazon Route 53',
      'AWS Direct Connect ร่วมกับ Amazon VPC',
      'Multi-AZ Deployment ร่วมกับ Elastic Load Balancing',
    ],
    correctIndex: 0,
    explanationTh:
      'Amazon CloudFront แคชวิดีโอและรูปภาพไว้ที่ Edge Locations ใกล้ผู้ชมทั่วโลก',
    relatedTermIds: ['edge-location', 'amazon-cloudfront', 'latency'],
  },
  {
    id: 'm3-boss-6',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'บริษัทต้องการบริการ DNS แปลงชื่อโดเมนเป็น IP และพาผู้ใช้ไปเครื่องที่เร็วที่สุด',
    questionTh: 'บริการใดของ AWS ที่ทำหน้าที่นี้?',
    options: [
      'Amazon CloudFront',
      'Amazon Route 53',
      'Amazon VPC',
      'AWS Direct Connect',
    ],
    correctIndex: 1,
    explanationTh:
      'Amazon Route 53 คือบริการ DNS บน AWS ที่รันผ่าน Edge Locations ทั่วโลก',
    relatedTermIds: ['amazon-route53', 'edge-location'],
  },
  {
    id: 'm3-boss-7',
    sectionRef: 'Section 3.2',
    scenarioTh:
      'ทีมพัฒนาต้องการเชื่อมชื่อโดเมนบริษัทและกระจายไฟล์เว็บไซต์ผ่านเครือข่าย AWS',
    questionTh: 'Amazon Route 53 และ CloudFront อยู่ในหมวดหมู่ใด?',
    options: ['Compute', 'Storage', 'Networking', 'Database'],
    correctIndex: 2,
    explanationTh:
      'Route 53, CloudFront และ VPC อยู่ในกลุ่ม Networking สำหรับเครือข่ายและ CDN',
    relatedTermIds: ['amazon-route53', 'amazon-cloudfront'],
  },
  {
    id: 'm3-boss-8',
    sectionRef: 'Section 3.2',
    scenarioTh:
      'ทีมไอทีต้องการบันทึกประวัติการเรียก API ทั้งหมดในบัญชี AWS เพื่อตรวจย้อนหลัง',
    questionTh: 'บริการ AWS CloudTrail จัดอยู่ในหมวดหมู่ใดของ AWS?',
    options: ['Storage', 'Management & Monitoring', 'Database', 'Compute'],
    correctIndex: 1,
    explanationTh:
      'CloudTrail และ CloudWatch อยู่ในกลุ่ม Management & Monitoring เฝ้าระวังระบบ',
    relatedTermIds: ['aws-cloudtrail'],
  },
  {
    id: 'm3-boss-9',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'แพลตฟอร์มการเงินระดับโลกต้องการแผน DR ให้ระบบยังทำงานได้แม้ล่มทั้ง Region',
    questionTh: 'ควรออกแบบสถาปัตยกรรมโครงสร้างพื้นฐานแบบใด?',
    options: [
      'เพิ่มสเปกเครื่อง EC2 ใน Availability Zone เดียว',
      'วางระบบกระจายหลาย Availability Zones ใน Region เดียว',
      'กระจายระบบและสำรองข้อมูลข้ามหลาย AWS Regions',
      'เปิดแคชหน้าเว็บไว้ที่ Edge Locations เพิ่มเติม',
    ],
    correctIndex: 2,
    explanationTh:
      'Multi-AZ กันล่มระดับตึก แต่หากต้องกันภัยพิบัติทั้งภูมิภาคต้องใช้ Multi-Region',
    relatedTermIds: ['aws-region', 'availability-zone', 'high-availability'],
  },
  {
    id: 'm3-boss-10',
    sectionRef: 'Section 3.2',
    scenarioTh:
      'แอปอยากรันโค้ดย่อรูปอัตโนมัติตอนอัปโหลด โดยไม่เปิดเครื่องทิ้งไว้และจ่ายตามรันจริง',
    questionTh: 'บริการ Compute ใดของ AWS ที่เหมาะกับงานนี้ที่สุด?',
    options: ['Amazon EC2', 'AWS Lambda', 'Amazon EBS', 'Amazon RDS'],
    correctIndex: 1,
    explanationTh:
      'AWS Lambda เป็น Serverless รันโค้ดตามเหตุการณ์โดยไม่ดูแลเครื่องและจ่ายตามจริง',
    relatedTermIds: ['pay-as-you-go', 'on-demand'],
  },
  {
    id: 'm3-boss-11',
    sectionRef: 'Section 3.2',
    scenarioTh:
      'บริษัทสื่ออยากเก็บภาพและวิดีโอหลายล้านไฟล์ที่ทนทานสูงและขยายพื้นที่ไม่จำกัด',
    questionTh: 'บริการ Storage ใดของ AWS ที่ออกแบบมาเพื่อโจทย์นี้?',
    options: ['Amazon EBS', 'Amazon S3', 'Amazon RDS', 'Amazon VPC'],
    correctIndex: 1,
    explanationTh:
      'Amazon S3 เป็น Object Storage ที่ทนทานสูง ขยายไม่จำกัด เหมาะกับเก็บสื่อจำนวนมาก',
    relatedTermIds: ['high-availability', 'amazon-cloudfront'],
  },
  {
    id: 'm3-boss-12',
    sectionRef: 'Section 3.2',
    scenarioTh:
      'เกมมือถือทั่วโลกต้องการฐานข้อมูล NoSQL แบบ Key-Value ที่ตอบสนองไวระดับ ms',
    questionTh: 'บริการ Database ใดของ AWS ที่ตอบโจทย์นี้ที่สุด?',
    options: ['Amazon RDS', 'Amazon DynamoDB', 'Amazon S3', 'Amazon Redshift'],
    correctIndex: 1,
    explanationTh:
      'Amazon DynamoDB เป็น NoSQL แบบ Fully Managed ที่เร็วสม่ำเสมอระดับมิลลิวินาที',
    relatedTermIds: ['latency', 'high-availability'],
  },
];
