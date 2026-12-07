import type { BossQuestion } from '../../types/course';

export const MODULE_3_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'm3-boss-1',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'บริษัทมีกลุ่มลูกค้าหลักอยู่ในประเทศไทยและสิงคโปร์ และต้องการให้หน้าเว็บโหลดตอบสนองไวที่สุดโดยไม่มีข้อจำกัดกฎหมายข้ามประเทศ',
    questionTh: 'ปัจจัยใดที่ช่วยให้ตัดสินใจเลือก Region สิงคโปร์ได้ชัดเจนที่สุด?',
    options: [
      'Proximity & Low Latency เพื่อให้อยู่ใกล้ผู้ใช้มากที่สุด',
      'ต้องการใช้แค่ AWS Basic Support',
      'เพราะทุก Region มีราคาเท่ากันหมดทั่วโลก',
      'เพราะ 1 Region มีได้แค่ 1 Availability Zone',
    ],
    correctIndex: 0,
    explanationTh:
      'การเลือก Region ที่อยู่ใกล้ฐานผู้ใช้ (เช่น Singapore สำหรับผู้ใช้ในไทย) ช่วยลด Latency ทำให้เว็บตอบสนองได้เร็วที่สุด',
    relatedTermIds: ['aws-region', 'latency'],
  },
  {
    id: 'm3-boss-2',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'ธนาคารในเยอรมนีมีกฎหมายบังคับว่าข้อมูลทางการเงินของลูกค้าต้องถูกเก็บและประมวลผลภายในสหภาพยุโรปเท่านั้น',
    questionTh: 'ข้อกำหนดนี้ตรงกับปัจจัยใดในการเลือก AWS Region?',
    options: [
      'Service Availability',
      'Data Governance & Compliance',
      'Edge Location Caching',
      'Volume Discount',
    ],
    correctIndex: 1,
    explanationTh:
      'Data Governance & Compliance คือกฎหมายหรือข้อบังคับเรื่องสถานที่เก็บข้อมูล ซึ่งมักเป็นปัจจัยแรกสุดในการเลือก AWS Region',
    relatedTermIds: ['data-residency', 'aws-region'],
  },
  {
    id: 'm3-boss-3',
    sectionRef: 'Section 3.1',
    scenarioTh:
      'สถาปนิกคลาวด์กำลังอธิบายโครงสร้างภายในของ 1 AWS Region ให้ทีมพัฒนาฟัง',
    questionTh: 'ข้อใดอธิบายความสัมพันธ์ระหว่าง Region กับ Availability Zone ได้ถูกต้องที่สุด?',
    options: [
      '1 Availability Zone ประกอบด้วยหลาย Regions รวมกัน',
      '1 Region ประกอบด้วยหลาย Availability Zones ที่แยกไฟฟ้าและเน็ตเวิร์กอิสระจากกัน',
      'Availability Zone คือชื่อเรียกอีกแบบของ Edge Location',
      'Data Center ทุกแห่งใน Region ใช้หม้อแปลงไฟฟ้าชุดเดียวกัน',
    ],
    correctIndex: 1,
    explanationTh:
      'แต่ละ AWS Region ประกอบด้วยหลาย Availability Zones (AZs) ซึ่งแต่ละ AZ มี Data Center, ไฟฟ้า และเน็ตเวิร์กแยกอิสระเพื่อป้องกันเหตุขัดข้องพร้อมกัน',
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
      'ย้ายระบบกลับไปทำ On-Premises',
      'ปิดการใช้งาน Amazon CloudFront',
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
    questionTh: 'โครงสร้างและบริการใดของ AWS ที่ช่วยแคชไฟล์ไว้ใกล้ผู้ชมทั่วโลก?',
    options: [
      'Edge Locations ร่วมกับ Amazon CloudFront',
      'AWS Organizations ร่วมกับ SCP',
      'AWS Pricing Calculator',
      'Amazon RDS เพียงอย่างเดียว',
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
      'Amazon S3',
      'Amazon Route 53',
      'AWS Budgets',
      'Amazon EBS',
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
      'นักพัฒนาต้องการสร้างเครือข่ายส่วนตัวบน AWS เพื่อกำหนดวง IP, Subnets และกฎการเข้าออกของ Traffic',
    questionTh: 'บริการ Amazon VPC จัดอยู่ในกลุ่มบริการใดของ AWS?',
    options: ['Compute', 'Storage', 'Networking', 'Database'],
    correctIndex: 2,
    explanationTh:
      'Amazon VPC, Amazon CloudFront และ Amazon Route 53 จัดอยู่ในกลุ่ม Networking ของ AWS',
    relatedTermIds: ['amazon-cloudfront', 'amazon-route53'],
  },
  {
    id: 'm3-boss-8',
    sectionRef: 'Section 3.2',
    scenarioTh:
      'ทีมดูแลระบบต้องการเฝ้าระวังกราฟ CPU ของเครื่อง Server และตั้งการแจ้งเตือนเมื่อระบบทำงานหนักผิดปกติ',
    questionTh: 'บริการ Amazon CloudWatch จัดอยู่ในกลุ่มบริการใดของ AWS?',
    options: ['Storage', 'Management & Monitoring', 'Database', 'Compute'],
    correctIndex: 1,
    explanationTh:
      'Amazon CloudWatch และ AWS CloudTrail อยู่ในกลุ่ม Management & Monitoring สำหรับติดตามและเฝ้าระวังการทำงานของระบบ',
    relatedTermIds: ['high-availability'],
  },
];
