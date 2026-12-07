import type { GlossaryEntry } from '../types/course';

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'cloud-computing',
    termEn: 'Cloud Computing',
    pronunciationTh: 'คลาวด์ คอมพิวติ้ง',
    shortTh: 'การเช่าใช้ทรัพยากรไอทีผ่านอินเทอร์เน็ตแบบจ่ายตามจริง',
    explanationTh:
      'การส่งมอบทรัพยากรไอที (เช่น เซิร์ฟเวอร์, พื้นที่เก็บข้อมูล, ฐานข้อมูล) แบบ On-Demand ผ่านอินเทอร์เน็ต โดยคิดค่าใช้จ่ายตามการใช้งานจริง (Pay-as-you-go)',
    analogyTh:
      'เหมือนการใช้ไฟฟ้าจากการไฟฟ้า: อยากใช้ไฟก็แค่เสียบปลั๊กเปิดสวิตช์ จ่ายตามหน่วยมิเตอร์ ไม่ต้องซื้อเครื่องปั่นไฟมาตั้งเองในบ้าน',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'on-demand',
    termEn: 'On-Demand',
    pronunciationTh: 'ออน-ดีมานด์',
    shortTh: 'พร้อมใช้งานทันทีเมื่อต้องการ',
    explanationTh:
      'สามารถกดสร้างหรือเรียกใช้ทรัพยากรไอทีได้ทันทีภายในไม่กี่วินาทีถึงไม่กี่นาที โดยไม่ต้องรอสั่งซื้อฮาร์ดแวร์เป็นสัปดาห์หรือเป็นเดือน',
    analogyTh: 'เหมือนสั่งอาหารเดลิเวอรีที่หิวเมื่อไรก็กดสั่งได้เลย ไม่ต้องออกไปซื้อวัตถุดิบมาปลูกเอง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'pay-as-you-go',
    termEn: 'Pay-as-you-go',
    pronunciationTh: 'เพย์-แอส-ยู-โก',
    shortTh: 'จ่ายเท่าที่ใช้จริง',
    explanationTh:
      'รูปแบบการคิดเงินที่จ่ายเฉพาะทรัพยากรและเวลาที่เราเปิดใช้งานจริง ถ้าปิดเครื่องหรือเลิกใช้ก็หยุดคิดเงินทันที ไม่มีสัญญาผูกมัดระยะยาว',
    analogyTh: 'เหมือนขึ้นแท็กซี่หรือเช่ารถรายชั่วโมง ขับเท่าไรจ่ายเท่านั้น ไม่ต้องผ่อนซื้อรถทั้งคัน',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'infrastructure-as-software',
    termEn: 'Infrastructure as Software',
    pronunciationTh: 'อินฟราสตรัคเจอร์ แอส ซอฟต์แวร์',
    shortTh: 'มองโครงสร้างเซิร์ฟเวอร์เป็นซอฟต์แวร์ที่สั่งงานได้',
    explanationTh:
      'แทนที่จะมองเซิร์ฟเวอร์เป็นเครื่องเหล็กที่ต้องเดินสายและยกติดตั้งเอง บน Cloud เราสามารถสร้าง แก้ไข หรือลบโครงสร้างทั้งหมดได้ผ่านโค้ดหรือหน้าเว็บเหมือนซอฟต์แวร์',
    analogyTh: 'เหมือนเปลี่ยนจากการก่ออิฐฉาบปูนจริง มาเป็นการสร้างบ้านในเกม Minecraft ที่กดคลิกเดียวก็สร้างหรือรื้อใหม่ได้',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'iaas',
    termEn: 'IaaS (Infrastructure as a Service)',
    pronunciationTh: 'ไอ-แอส',
    shortTh: 'เช่าโครงสร้างพื้นฐาน (ยืดหยุ่นสูงสุด แต่ดูแลเองเยอะสุด)',
    explanationTh:
      'ผู้ให้บริการดูแลฮาร์ดแวร์และเครื่องจริงให้ ส่วนเราเป็นคนเลือกและดูแลระบบปฏิบัติการ (OS), แอปพลิเคชัน และการตั้งค่าเอง คล้ายการคุมเซิร์ฟเวอร์แบบเดิมที่สุด เช่น Amazon EC2',
    analogyTh: 'เหมือนเช่าห้องเปล่าพร้อมน้ำไฟ: คุณเลือกเฟอร์นิเจอร์ จัดห้อง และทำความสะอาดเองได้เต็มที่',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'paas',
    termEn: 'PaaS (Platform as a Service)',
    pronunciationTh: 'แพส',
    shortTh: 'เช่าแพลตฟอร์มพร้อมรันโค้ด (ไม่ต้องยุ่งกับ OS/Hardware)',
    explanationTh:
      'ผู้ให้บริการจัดการทั้งฮาร์ดแวร์และระบบปฏิบัติการให้หมด เราแค่เอาโค้ดแอปพลิเคชันขึ้นไปรันและดูแลข้อมูลของเรา เช่น AWS Elastic Beanstalk',
    analogyTh: 'เหมือนเช่าคอนโดพร้อมเฟอร์นิเจอร์และแม่บ้านส่วนกลาง คุณแค่หิ้วกระเป๋าเสื้อผ้าเข้าไปอยู่ได้เลย',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'saas',
    termEn: 'SaaS (Software as a Service)',
    pronunciationTh: 'แซส',
    shortTh: 'ซอฟต์แวร์สำเร็จรูป พร้อมใช้งานทันที',
    explanationTh:
      'ผลิตภัณฑ์สำเร็จรูปที่ผู้ให้บริการดูแลทั้งหมดตั้งแต่เซิร์ฟเวอร์ยันตัวแอป เราแค่ล็อกอินเข้าไปใช้งานได้เลย เช่น Gmail, Google Docs, Dropbox',
    analogyTh: 'เหมือนไปกินข้าวที่ร้านอาหาร นั่งโต๊ะสั่งเมนูแล้วทานได้เลย ไม่ต้องทำครัวหรือล้างจานเอง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'cloud-based-deployment',
    termEn: 'Cloud-based Deployment',
    pronunciationTh: 'คลาวด์-เบส ดีพลอยเมนต์',
    shortTh: 'วางระบบทั้งหมดไว้บน Cloud 100%',
    explanationTh:
      'แอปพลิเคชันและโครงสร้างพื้นฐานทั้งหมดถูกรันอยู่บน Cloud โดยตรง (สร้างใหม่บน Cloud หรือย้ายมาจากเซิร์ฟเวอร์เดิมทั้งหมด)',
    analogyTh: 'เหมือนร้านค้าออนไลน์เต็มตัวที่ไม่มีหน้าร้านจริง ใช้โกดังและระบบขนส่งออนไลน์ทั้งหมด',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'on-premises',
    termEn: 'On-Premises (Private Cloud)',
    pronunciationTh: 'ออน-พรีมิสเซส',
    shortTh: 'ตั้งเซิร์ฟเวอร์ไว้ในองค์กรเอง',
    explanationTh:
      'การติดตั้งและรันระบบทั้งหมดไว้ในห้องเซิร์ฟเวอร์ (Datacenter) ขององค์กรเอง มักใช้เมื่อมีข้อกำหนดกฎหมายเข้มงวดหรือมีฮาร์ดแวร์เดิมที่ยังต้องใช้อยู่',
    analogyTh: 'เหมือนสร้างครัวและห้องเย็นเก็บวัตถุดิบไว้ในบ้านตัวเอง คุมทุกอย่างเอง 100% แต่จ่ายค่าดูแลเองทั้งหมด',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'hybrid-deployment',
    termEn: 'Hybrid Deployment',
    pronunciationTh: 'ไฮบริด ดีพลอยเมนต์',
    shortTh: 'ลูกผสมระหว่าง Cloud กับ On-Premises',
    explanationTh:
      'เชื่อมต่อระบบที่อยู่บน Cloud เข้ากับเซิร์ฟเวอร์เดิมในองค์กร เหมาะกับองค์กรที่กำลังค่อยๆ ย้ายขึ้น Cloud หรือจำเป็นต้องเก็บข้อมูลบางส่วนไว้ในองค์กรตามกฎหมาย',
    analogyTh: 'เหมือนร้านที่มีทั้งหน้าร้านเดิมไว้เก็บเอกสารสำคัญ และใช้โกดัง Cloud ช่วยรับออเดอร์ตอนลูกค้าเยอะ',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'capex',
    termEn: 'CapEx (Capital Expense)',
    pronunciationTh: 'แคป-เอ็กซ์',
    shortTh: 'เงินลงทุนก้อนใหญ่ล่วงหน้า',
    explanationTh:
      'ค่าใช้จ่ายที่ต้องควักเงินก้อนใหญ่จ่ายล่วงหน้าเพื่อซื้อสินทรัพย์ถาวร เช่น ซื้อเครื่องเซิร์ฟเวอร์และสร้างห้อง Datacenter ก่อนที่จะรู้ด้วยซ้ำว่าจะมีคนใช้จริงกี่คน',
    analogyTh: 'เหมือนซื้อรถด้วยเงินสดก้อนใหญ่ตั้งแต่ยังไม่รู้ว่าจะได้ขับบ่อยแค่ไหน',
    moduleId: 'module-01',
    sectionRef: 'Section 1.2',
  },
  {
    id: 'opex',
    termEn: 'OpEx (Variable / Operational Expense)',
    pronunciationTh: 'ออป-เอ็กซ์',
    shortTh: 'ค่าใช้จ่ายผันแปรตามการใช้งานจริง',
    explanationTh:
      'ค่าใช้จ่ายที่เกิดขึ้นเฉพาะตอนใช้งานจริง (เช่น จ่ายค่า Cloud รายชั่วโมง/รายวินาที) ทำให้ไม่ต้องลงเงินก้อนใหญ่ตั้งแต่แรกและคุมงบได้ยืดหยุ่น',
    analogyTh: 'เหมือนจ่ายค่า Grab เฉพาะวันที่ต้องเดินทาง วันไหนอยู่บ้านก็เสีย 0 บาท',
    moduleId: 'module-01',
    sectionRef: 'Section 1.2',
  },
  {
    id: 'economies-of-scale',
    termEn: 'Economies of Scale',
    pronunciationTh: 'อีโคโนมีส์ ออฟ สเกล',
    shortTh: 'ประหยัดต่อขนาด (ยิ่งซื้อเยอะ ต้นทุนยิ่งถูก)',
    explanationTh:
      'เพราะ AWS มีลูกค้าหลายแสนรายรวมกัน ทำให้ซื้อฮาร์ดแวร์และพลังงานในปริมาณมหาศาลได้ในราคาถูก แล้วส่งต่อความประหยัดกลับมาเป็นราคาที่ถูกลงให้ลูกค้าทุกคน',
    analogyTh: 'เหมือนซื้อของราคาส่งยกลังร่วมกับคนทั้งหมู่บ้าน ทำให้ได้ราคาถูกกว่าไปซื้อทีละชิ้นเองมาก',
    moduleId: 'module-01',
    sectionRef: 'Section 1.2',
  },
  {
    id: 'elasticity',
    termEn: 'Elasticity',
    pronunciationTh: 'อิลาสทิซิตี้',
    shortTh: 'ความยืดหยุ่น ขยาย-หดได้ตามปริมาณงาน',
    explanationTh:
      'ความสามารถในการขยายจำนวนเซิร์ฟเวอร์เพิ่มอัตโนมัติเมื่อมีคนเข้าเว็บเยอะ และลดจำนวนลงเมื่อคนน้อย ทำให้ไม่ต้องเดาขนาดล่วงหน้า',
    analogyTh: 'เหมือนยางยืดที่ขยายออกตอนมีคนเข้าเว็บช่วง Flash Sale แล้วหดกลับเมื่อจบโปรโมชัน',
    moduleId: 'module-01',
    sectionRef: 'Section 1.2',
  },
  {
    id: 'agility',
    termEn: 'Agility',
    pronunciationTh: 'อะจิลิตี้',
    shortTh: 'ความคล่องตัว ทดลองและเปิดตัวไว',
    explanationTh:
      'บน Cloud นักพัฒนาสามารถเปิดเครื่องทดลองไอเดียใหม่ได้ในไม่กี่คลิก แทนที่จะรอจัดซื้อเครื่องเป็นสัปดาห์ ทำให้ลองผิดลองถูกและออกฟีเจอร์ใหม่ได้เร็วมาก',
    analogyTh: 'เหมือนเช่าสตูดิโอถ่ายงานที่กดจองแล้วเข้าถ่ายได้ใน 5 นาที ไม่ต้องรอสร้างตึกเอง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.2',
  },
  {
    id: 'aws-console',
    termEn: 'AWS Management Console',
    pronunciationTh: 'เอดับเบิลยูเอส แมเนจเมนต์ คอนโซล',
    shortTh: 'หน้าเว็บควบคุมบริการ AWS แบบคลิก (GUI)',
    explanationTh:
      'หน้าเว็บเบราว์เซอร์แบบ Graphical User Interface (GUI) ที่ให้ผู้ใช้กดคลิกสร้างและจัดการบริการ AWS ได้ง่ายที่สุด เหมาะกับผู้เริ่มต้นและงานที่ทำเป็นครั้งคราว',
    analogyTh: 'เหมือนแอปธนาคารบนมือถือที่กดปุ่มสวยงามเข้าใจง่าย ไม่ต้องพิมพ์คำสั่งเอง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.3',
  },
  {
    id: 'aws-cli',
    termEn: 'AWS CLI (Command Line Interface)',
    pronunciationTh: 'เอดับเบิลยูเอส ซีแอลไอ',
    shortTh: 'เครื่องมือสั่งงาน AWS ผ่านคำสั่งใน Terminal',
    explanationTh:
      'เครื่องมือพิมพ์คำสั่งใน Terminal/Command Prompt เพื่อควบคุมบริการ AWS เหมาะกับการเขียนสคริปต์ทำงานซ้ำๆ แบบอัตโนมัติ (Automation)',
    analogyTh: 'เหมือนคีย์ลัดหรือสคริปต์สั่งงานชุดใหญ่ กดรันคำสั่งเดียวสร้างเซิร์ฟเวอร์ 50 เครื่องได้ทันที',
    moduleId: 'module-01',
    sectionRef: 'Section 1.3',
  },
  {
    id: 'aws-sdk',
    termEn: 'AWS SDK (Software Development Kit)',
    pronunciationTh: 'เอดับเบิลยูเอส เอสดีเค',
    shortTh: 'ชุดไลบรารีสำหรับเชื่อมต่อ AWS จากโค้ดโปรแกรม',
    explanationTh:
      'ชุดไลบรารีสำหรับภาษาโปรแกรมต่างๆ (เช่น Python, JavaScript, Java) เพื่อให้แอปพลิเคชันของเราสั่งงาน AWS (เช่น อัปโหลดไฟล์ขึ้น S3) ได้จากในโค้ดโดยตรง',
    analogyTh: 'เหมือนปลั๊กอะแดปเตอร์ที่ทำให้โค้ด Python หรือ JS ของคุณคุยกับบริการ AWS ได้ทันที',
    moduleId: 'module-01',
    sectionRef: 'Section 1.3',
  },
  {
    id: 'aws-caf',
    termEn: 'AWS CAF (Cloud Adoption Framework)',
    pronunciationTh: 'เอดับเบิลยูเอส แคฟ',
    shortTh: 'คู่มือวางแผนย้ายองค์กรขึ้น Cloud อย่างเป็นระบบ',
    explanationTh:
      'กรอบแนวทางและ Best Practices จาก AWS ที่ช่วยองค์กรวางแผนการย้ายขึ้น Cloud ให้ครบทุกมิติ แบ่งออกเป็น 6 มุมมอง (Perspectives) ใน 2 ฝั่ง คือ Business และ Technical',
    analogyTh: 'เหมือนเช็กลิสต์ย้ายบ้านฉบับมืออาชีพ ที่แบ่งหน้าที่ชัดเจนทั้งฝ่ายงบประมาณ ฝ่ายคน และฝ่ายช่างเทคนิค',
    moduleId: 'module-01',
    sectionRef: 'Section 1.4',
  },
  {
    id: 'caf-business-perspectives',
    termEn: 'Business Capabilities (CAF)',
    pronunciationTh: 'บิสซิเนส เคพาบิลิตี้ส์',
    shortTh: 'มุมมองฝั่งธุรกิจของ AWS CAF (Business, People, Governance)',
    explanationTh:
      '3 มุมมองฝั่งธุรกิจใน AWS CAF ได้แก่ Business (ความคุ้มค่าและเป้าหมายธุรกิจ), People (การพัฒนาทักษะและวัฒนธรรมคนในองค์กร), และ Governance (การกำกับดูแลงบและความเสี่ยง)',
    analogyTh: 'เหมือนทีมผู้บริหาร ฝ่ายบุคคล (HR) และฝ่ายบัญชี ที่คอยดูว่าย้ายขึ้น Cloud แล้วคุ้มค่าและคนพร้อมไหม',
    moduleId: 'module-01',
    sectionRef: 'Section 1.4',
  },
  {
    id: 'caf-technical-perspectives',
    termEn: 'Technical Capabilities (CAF)',
    pronunciationTh: 'เทคนิคอล เคพาบิลิตี้ส์',
    shortTh: 'มุมมองฝั่งเทคนิคของ AWS CAF (Platform, Security, Operations)',
    explanationTh:
      '3 มุมมองฝั่งเทคนิคใน AWS CAF ได้แก่ Platform (สถาปัตยกรรมระบบ), Security (ความปลอดภัยและสิทธิ์การเข้าถึง), และ Operations (การดูแลรันระบบประจำวันและรับมือเหตุขัดข้อง)',
    analogyTh: 'เหมือนทีมวิศวกร ทีมไซเบอร์ซีเคียวริตี้ และทีมดูแลระบบ (IT Ops) ที่ลงมือสร้างและเฝ้าระวังระบบจริง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.4',
  },
  // Module 2: Cloud Economics and Billing
  {
    id: 'cost-drivers',
    termEn: '3 Cost Drivers',
    pronunciationTh: 'ทรี คอสต์ ไดรเวอร์ส',
    shortTh: '3 ปัจจัยหลักที่ทำให้เกิดค่าใช้จ่ายบน AWS',
    explanationTh:
      'ค่าใช้จ่ายหลักบน AWS มาจาก 3 อย่างคือ Compute (พลังประมวลผล), Storage (พื้นที่เก็บข้อมูล), และ Outbound Data Transfer (การส่งข้อมูลออกนอก AWS ส่วนข้อมูลเข้าฟรี)',
    analogyTh: 'เหมือนค่าเช่าออฟฟิศที่คิดจากขนาดห้อง ค่าเช่าโกดังเก็บของ และค่าขนส่งพัสดุขาออก',
    moduleId: 'module-02',
    sectionRef: 'Section 2.1',
  },
  {
    id: 'aws-free-tier',
    termEn: 'AWS Free Tier',
    pronunciationTh: 'เอดับเบิลยูเอส ฟรี เทียร์',
    shortTh: 'สิทธิ์ทดลองใช้บริการ AWS ฟรีตามโควตา',
    explanationTh:
      'โควตาการใช้งานฟรีของ AWS แบ่งเป็น 3 แบบคือ Always Free (ฟรีตลอด), 12 Months Free (ฟรี 12 เดือนแรก), และ Short-term Trials (ทดลองใช้ระยะสั้น)',
    analogyTh: 'เหมือนสิทธิ์ชิมฟรีและโปรโมชันทดลองใช้ก่อนตัดสินใจจ่ายเงินจริง',
    moduleId: 'module-02',
    sectionRef: 'Section 2.1',
  },
  {
    id: 'aws-pricing-calculator',
    termEn: 'AWS Pricing Calculator',
    pronunciationTh: 'เอดับเบิลยูเอส ไพรซิ่ง แคลคิวเลเตอร์',
    shortTh: 'เครื่องมือประเมินค่าใช้จ่ายล่วงหน้าก่อนสร้างระบบจริง',
    explanationTh:
      'เครื่องมือบนเว็บสำหรับจำลองและคำนวณงบประมาณรายเดือนล่วงหน้าก่อนจะไปกดเปิดใช้งานบริการ AWS จริง',
    analogyTh: 'เหมือนเครื่องคิดเลขประเมินราคาก่อสร้างก่อนลงมือสร้างบ้านจริง',
    moduleId: 'module-02',
    sectionRef: 'Section 2.1',
  },
  {
    id: 'tco',
    termEn: 'TCO (Total Cost of Ownership)',
    pronunciationTh: 'ทีซีโอ',
    shortTh: 'ต้นทุนรวมทั้งหมดตลอดอายุการใช้งานระบบ',
    explanationTh:
      'การคำนวณต้นทุนทั้งหมดของการเป็นเจ้าของระบบ ไม่ใช่แค่ค่าซื้อเครื่อง Server แต่รวมค่าไฟ ค่าแอร์ ค่าเช่าพื้นที่ และค่าจ้างคนดูแล เพื่อนำมาเทียบความคุ้มค่าระหว่าง On-Premises กับ AWS',
    analogyTh: 'เหมือนเทียบซื้อรถที่ไม่ได้ดูแค่ราคารถ แต่ต้องรวมค่าน้ำมัน ประกัน ค่าจอด และค่าซ่อมตลอด 3–5 ปี',
    moduleId: 'module-02',
    sectionRef: 'Section 2.2',
  },
  {
    id: 'aws-organizations',
    termEn: 'AWS Organizations',
    pronunciationTh: 'เอดับเบิลยูเอส ออร์แกไนเซชันส์',
    shortTh: 'ระบบบริหารจัดการบัญชี AWS หลายบัญชีจากศูนย์กลาง',
    explanationTh:
      'บริการที่ช่วยองค์กรรวมหลายบัญชี AWS มาจัดการจากจุดเดียว แบ่งกลุ่มเป็น Organizational Units (OUs) คุมสิทธิ์ด้วย SCP และรวมบิลค่าใช้จ่ายได้',
    analogyTh: 'เหมือนสำนักงานใหญ่ที่คุมทุกสาขา แยกแผนกได้ชัดเจน และจ่ายบิลรวมกันที่เดียว',
    moduleId: 'module-02',
    sectionRef: 'Section 2.3',
  },
  {
    id: 'consolidated-billing',
    termEn: 'Consolidated Billing',
    pronunciationTh: 'คอนโซลิเดเต็ด บิลลิ่ง',
    shortTh: 'รวมบิลทุกบัญชี AWS ไว้ในใบแจ้งหนี้เดียว + ได้ส่วนลดปริมาณ',
    explanationTh:
      'ฟีเจอร์ใน AWS Organizations ที่รวมยอดใช้งานของทุกบัญชีลูกมาออกเป็นบิลใบเดียว และนับปริมาณการใช้งานรวมกันเพื่อให้ได้ส่วนลด Volume Discount ถูกลง',
    analogyTh: 'เหมือนสั่งของรวมกันทั้งออฟฟิศในบิลเดียว ทำให้ยอดถึงเกณฑ์ได้ราคาส่งทุกคน',
    moduleId: 'module-02',
    sectionRef: 'Section 2.3',
  },
  {
    id: 'scp',
    termEn: 'SCP (Service Control Policy)',
    pronunciationTh: 'เอสซีพี',
    shortTh: 'กฎคุมเพดานสิทธิ์ระดับบัญชีใน AWS Organizations',
    explanationTh:
      'นโยบายควบคุมจากส่วนกลางที่กำหนดว่าบัญชีลูกหรือ OU ไหน "ทำอะไรได้หรือห้ามทำอะไร" เช่น ห้ามแผนก Dev เปิดเครื่อง GPU ราคาแพง',
    analogyTh: 'เหมือนกฎวงเงินบัตรเครดิตบริษัทที่ล็อกไว้ว่าแผนกไหนรูดซื้อของประเภทไหนได้บ้าง',
    moduleId: 'module-02',
    sectionRef: 'Section 2.3',
  },
  {
    id: 'aws-cost-explorer',
    termEn: 'AWS Cost Explorer',
    pronunciationTh: 'เอดับเบิลยูเอส คอสต์ เอ็กซ์พลอเรอร์',
    shortTh: 'กราฟวิเคราะห์ยอดค่าใช้จ่ายย้อนหลังและคาดการณ์อนาคต',
    explanationTh:
      'เครื่องมือแสดงกราฟค่าใช้จ่ายและปริมาณการใช้งาน AWS ย้อนหลัง (สูงสุด 12–13 เดือน) พร้อมคาดการณ์แนวโน้มค่าใช้จ่ายล่วงหน้าได้',
    analogyTh: 'เหมือนหน้าสรุปกราฟรายจ่ายในแอปธนาคารที่ดูได้ว่าเดือนไหนใช้จ่ายหมวดไหนเยอะสุด',
    moduleId: 'module-02',
    sectionRef: 'Section 2.4',
  },
  {
    id: 'aws-budgets',
    termEn: 'AWS Budgets',
    pronunciationTh: 'เอดับเบิลยูเอส บัดเจ็ตส์',
    shortTh: 'ตั้งงบประมาณและส่งแจ้งเตือนเมื่อค่าใช้จ่ายใกล้เกินเป้า',
    explanationTh:
      'เครื่องมือตั้งเพดานงบประมาณรายเดือนและส่งอีเมลหรือแจ้งเตือนทันทีเมื่อค่าใช้จ่ายจริงหรือค่าคาดการณ์ใกล้แตะขีดจำกัดที่ตั้งไว้',
    analogyTh: 'เหมือนตั้งเตือนในแอปว่าถ้าใช้เงินเกิน 5,000 บาทให้เด้งแจ้งเตือนทันทีก่อนงบบานปลาย',
    moduleId: 'module-02',
    sectionRef: 'Section 2.4',
  },
  {
    id: 'aws-cur',
    termEn: 'AWS Cost & Usage Report',
    pronunciationTh: 'เอดับเบิลยูเอส คอสต์ แอนด์ ยูเซจ รีพอร์ต',
    shortTh: 'ไฟล์รายงานค่าใช้จ่ายละเอียดที่สุดระดับรายชั่วโมง',
    explanationTh:
      'รายงานข้อมูลค่าใช้จ่ายและการใช้งานที่ละเอียดที่สุดของ AWS ส่งออกเป็นไฟล์ CSV/Parquet ลง S3 เพื่อนำไปวิเคราะห์เชิงลึกต่อได้',
    analogyTh: 'เหมือนใบเสร็จรายการละเอียดยิบทุกบรรทัดสำหรับฝ่ายบัญชีเอาไปทำไฟล์วิเคราะห์ต่อ',
    moduleId: 'module-02',
    sectionRef: 'Section 2.4',
  },
  {
    id: 'tam',
    termEn: 'TAM (Technical Account Manager)',
    pronunciationTh: 'แทม',
    shortTh: 'ผู้เชี่ยวชาญด้านเทคนิคจาก AWS (Dedicated ใน Enterprise / Pooled ใน Enterprise On-Ramp)',
    explanationTh:
      'วิศวกรผู้เชี่ยวชาญจาก AWS ที่คอยให้คำปรึกษาเชิงรุกและวางแผนสถาปัตยกรรม โดย Dedicated TAM (ประจำองค์กรโดยเฉพาะ) มีให้ใน AWS Enterprise Support ส่วน AWS Enterprise On-Ramp จะได้รับสิทธิ์เข้าถึงทีม Pooled TAMs',
    analogyTh: 'เหมือนมีวิศวกรส่วนตัวจาก AWS มานั่งเป็นที่ปรึกษาประจำทีมของคุณโดยเฉพาะ',
    moduleId: 'module-02',
    sectionRef: 'Section 2.5',
  },
  // Module 3: AWS Global Infrastructure Overview
  {
    id: 'aws-region',
    termEn: 'AWS Region',
    pronunciationTh: 'เอดับเบิลยูเอส รีเจียน',
    shortTh: 'พื้นที่ทางภูมิศาสตร์ที่มีกลุ่ม Data Center ของ AWS ตั้งอยู่',
    explanationTh:
      'พื้นที่ทางภูมิศาสตร์จริงทั่วโลก เช่น ไทย (ap-southeast-7), สิงคโปร์, โตเกียว, แฟรงก์เฟิร์ต หรือเวอร์จิเนีย แต่ละ Region ถูกแยกขาดจากกันอย่างอิสระ โดยมาตรฐาน AWS ยุคใหม่จะมีอย่างน้อย 3 Availability Zones ภายใน',
    analogyTh: 'เหมือนสาขาหลักของบริษัทในแต่ละประเทศ เช่น สาขาไทย สาขาสิงคโปร์ หรือสาขาญี่ปุ่น',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'availability-zone',
    termEn: 'Availability Zone (AZ)',
    pronunciationTh: 'อะเวละบิลิตี้ โซน',
    shortTh: 'กลุ่ม Data Center อิสระภายใน Region เดียวกัน',
    explanationTh:
      'โซนย่อยภายใน Region ที่ประกอบด้วย Data Center แยกอิสระ 1 แห่งขึ้นไป มีระบบไฟฟ้า แอร์ และเน็ตเวิร์กแยกขาดจากกัน เพื่อป้องกันไม่ให้ไฟดับจุดเดียวทำให้ระบบล่มทั้งหมด',
    analogyTh: 'เหมือนตึกคนละหลังในเมืองเดียวกัน ถ้าตึก A ไฟดับ ตึก B ก็ยังเปิดทำงานต่อได้ทันที',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'high-availability',
    termEn: 'High Availability',
    pronunciationTh: 'ไฮ อะเวละบิลิตี้',
    shortTh: 'ความพร้อมใช้งานสูง ระบบทำงานต่อเนื่องไม่ล่มง่าย',
    explanationTh:
      'การออกแบบระบบให้ทำงานต่อไปได้แม้ส่วนใดส่วนหนึ่งขัดข้อง เช่น การวางแอปกระจายไว้หลาย Availability Zones (Multi-AZ) ภายใน Region เดียวกัน',
    analogyTh: 'เหมือนร้านที่มีเครื่องทำกาแฟ 2 เครื่อง ถ้าเครื่องหนึ่งเสีย อีกเครื่องยังชงขายลูกค้าต่อได้ไม่สะดุด',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'edge-location',
    termEn: 'Edge Location',
    pronunciationTh: 'เอดจ์ โลเคชัน',
    shortTh: 'จุดแคชข้อมูลใกล้ผู้ใช้ทั่วโลกเพื่อลด Latency',
    explanationTh:
      'จุดเชื่อมต่อย่อยของ AWS ที่กระจายอยู่ตามเมืองใหญ่ทั่วโลก ใช้เก็บแคชไฟล์ภาพ วิดีโอ และหน้าเว็บไว้ใกล้ผู้ใช้มากที่สุด เพื่อให้โหลดได้ไวที่สุด',
    analogyTh: 'เหมือนร้านสะดวกซื้อปากซอยที่ไม่ต้องขับรถไปถึงโรงงานใหญ่ แค่เดินปากซอยก็ได้ของทันที',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'amazon-cloudfront',
    termEn: 'Amazon CloudFront',
    pronunciationTh: 'อเมซอน คลาวด์ฟรอนต์',
    shortTh: 'บริการ CDN ส่งไฟล์และวิดีโอผ่าน Edge Locations ทั่วโลก',
    explanationTh:
      'บริการ Content Delivery Network (CDN) ของ AWS ที่นำสำเนาไฟล์ไปแคชไว้ที่ Edge Locations ใกล้ตัวผู้ใช้งาน ช่วยลด Latency และทำให้เว็บโหลดไวขึ้นมาก',
    analogyTh: 'เหมือนเครือข่ายศูนย์กระจายสินค้าด่วนที่สต็อกสินค้าขายดีไว้ใกล้บ้านลูกค้าทุกจังหวัด',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'amazon-route53',
    termEn: 'Amazon Route 53',
    pronunciationTh: 'อเมซอน เราต์ ฟิฟตี้ทรี',
    shortTh: 'บริการ DNS แปลงชื่อโดเมนเป็น IP และพาผู้ใช้ไปเซิร์ฟเวอร์ที่ใกล้ที่สุด',
    explanationTh:
      'บริการ Domain Name System (DNS) บน Cloud ที่ทำงานผ่าน Edge Locations ช่วยแปลงชื่อเว็บเป็น IP Address และนำทาง Traffic ไปยังปลายทางที่เสถียรและเร็วที่สุด',
    analogyTh: 'เหมือนสมุดโทรศัพท์และ GPS นำทาง ที่คอยบอกเบราว์เซอร์ว่าต้องวิ่งไปที่เซิร์ฟเวอร์เครื่องไหน',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'latency',
    termEn: 'Latency',
    pronunciationTh: 'เลเทนซี่',
    shortTh: 'ระยะเวลาหน่วงในการส่งข้อมูลไป-กลับ',
    explanationTh:
      'เวลาที่ข้อมูลใช้เดินทางจากเครื่องผู้ใช้ไปยังเซิร์ฟเวอร์และส่งกลับมา ยิ่งเลือก Region หรือ Edge Location ใกล้ผู้ใช้มากเท่าไร Latency ยิ่งต่ำและเว็บยิ่งตอบสนองไว',
    analogyTh: 'เหมือนระยะเวลาที่รออาหารมาเสิร์ฟ ยิ่งร้านอยู่ใกล้บ้าน อาหารยิ่งมาถึงเร็ว',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'data-residency',
    termEn: 'Data Residency & Compliance',
    pronunciationTh: 'ดาต้า เรสซิเดนซี่ แอนด์ คอมพลายแอนซ์',
    shortTh: 'ข้อกำหนดกฎหมายว่าข้อมูลต้องเก็บอยู่ในประเทศ/ภูมิภาคใด',
    explanationTh:
      'ปัจจัยแรกในการเลือก AWS Region เมื่อกฎหมายหรือนโยบายองค์กรบังคับว่าข้อมูลลูกค้าต้องถูกจัดเก็บและประมวลผลอยู่ภายในประเทศหรือสหภาพที่กำหนดเท่านั้น',
    analogyTh: 'เหมือนกฎที่เอกสารราชการของประเทศไหนต้องเก็บไว้ในตู้เซฟของประเทศนั้น ห้ามส่งออกนอกประเทศ',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  // Module 4: AWS Cloud Security
  {
    id: 'shared-responsibility',
    termEn: 'Shared Responsibility Model',
    pronunciationTh: 'แชร์ด รีสปอนซิบิลิตี้ โมเดล',
    shortTh: 'แบ่งหน้าที่ความปลอดภัย: AWS ดูแล "OF the Cloud" · เราดูแล "IN the Cloud"',
    explanationTh:
      'AWS รับผิดชอบความปลอดภัยของโครงสร้างพื้นฐานทั้งหมด (Data Center, Hardware, Network, Hypervisor) ส่วนลูกค้าดูแลข้อมูล การตั้งค่าสิทธิ์ IAM, Firewall และ Guest OS บน EC2 เอง',
    analogyTh: 'เหมือนเช่าคอนโด: นิติบุคคลดูแลรปภ.และตัวตึก (OF) ส่วนคุณต้องล็อกประตูห้องและเก็บของมีค่าเอง (IN)',
    moduleId: 'module-04',
    sectionRef: 'Section 4.1',
  },
  {
    id: 'aws-iam',
    termEn: 'AWS IAM',
    pronunciationTh: 'เอดับเบิลยูเอส ไอเอเอ็ม',
    shortTh: 'ระบบจัดการตัวตนและสิทธิ์การเข้าถึงบริการ AWS',
    explanationTh:
      'Identity and Access Management ใช้สร้าง Users, Groups, Roles และ Policies เพื่อควบคุมว่า "ใคร" สามารถเข้าถึงบริการ AWS ตัวไหนได้บ้างอย่างปลอดภัย',
    analogyTh: 'เหมือนระบบคีย์การ์ดออฟฟิศที่กำหนดว่าบัตรแต่ละใบเปิดเข้าห้องไหนได้บ้าง',
    moduleId: 'module-04',
    sectionRef: 'Section 4.2',
  },
  {
    id: 'least-privilege',
    termEn: 'Principle of Least Privilege',
    pronunciationTh: 'ลีสต์ พริวิเลจ',
    shortTh: 'ให้สิทธิ์เท่าที่จำเป็นต้องใช้ทำงานเท่านั้น',
    explanationTh:
      'หลักการความปลอดภัยพื้นฐานที่ให้สิทธิ์ผู้ใช้หรือแอปพลิเคชันเฉพาะเท่าที่ต้องใช้ทำงานจริง เพื่อลดความเสียหายหากบัญชีถูกแฮกหรือเผลอกดลบข้อมูล',
    analogyTh: 'เหมือนให้กุญแจเฉพาะห้องที่พนักงานต้องทำงาน ไม่ได้แจกกุญแจตู้เซฟใหญ่ให้ทุกคน',
    moduleId: 'module-04',
    sectionRef: 'Section 4.2',
  },
  {
    id: 'iam-role',
    termEn: 'IAM Role',
    pronunciationTh: 'ไอเอเอ็ม โรล',
    shortTh: 'สิทธิ์ชั่วคราวสำหรับบริการ AWS หรือผู้ใช้โดยไม่ต้องฝังรหัสผ่านถาวร',
    explanationTh:
      'ชุดสิทธิ์แบบชั่วคราวที่มอบให้ EC2, Lambda หรือผู้ใช้ข้ามบัญชีสวมสิทธิ์ใช้งานได้โดยไม่ต้องสร้าง Access Key ถาวรเก็บไว้ในโค้ด',
    analogyTh: 'เหมือนบัตร Visitor ชั่วคราวที่ยื่นให้ช่างซ่อมสวมเข้าห้องเซิร์ฟเวอร์เฉพาะตอนทำงานเสร็จแล้วคืน',
    moduleId: 'module-04',
    sectionRef: 'Section 4.2',
  },
  {
    id: 'mfa',
    termEn: 'MFA (Multi-Factor Authentication)',
    pronunciationTh: 'เอ็มเอฟเอ',
    shortTh: 'การยืนยันตัวตน 2 ชั้นขึ้นไปก่อนเข้าสู่ระบบ',
    explanationTh:
      'การเพิ่มชั้นความปลอดภัยนอกเหนือจากรหัสผ่าน เช่น รหัส OTP 6 หลักจากแอป Authenticator หรือ Hardware Key โดยเฉพาะบัญชี Root User ต้องเปิด MFA เสมอ',
    analogyTh: 'เหมือนต้องใช้ทั้งกุญแจบ้านและรหัสผ่านหน้าประตูถึงจะเข้าบ้านได้',
    moduleId: 'module-04',
    sectionRef: 'Section 4.3',
  },
  {
    id: 'aws-cloudtrail',
    termEn: 'AWS CloudTrail',
    pronunciationTh: 'เอดับเบิลยูเอส คลาวด์เทรล',
    shortTh: 'สมุดบันทึกประวัติการเรียก API และการใช้งานทั้งหมดในบัญชี AWS',
    explanationTh:
      'บริการบันทึก Audit Log ว่าใครทำอะไร เมื่อไร จาก IP ไหน ในบัญชี AWS ทั้งหมด ช่วยตรวจสอบย้อนหลังเมื่อเกิดเหตุผิดปกติหรือการเปลี่ยนแปลงระบบ',
    analogyTh: 'เหมือนกล้องวงจรปิดและสมุดลงชื่อเข้า-ออกที่บันทึกทุกการกระทำในอาคารไว้ตรวจสอบย้อนหลัง',
    moduleId: 'module-04',
    sectionRef: 'Section 4.4',
  },
  {
    id: 'aws-shield',
    termEn: 'AWS Shield',
    pronunciationTh: 'เอดับเบิลยูเอส ชิลด์',
    shortTh: 'บริการป้องกันการโจมตีแบบ DDoS',
    explanationTh:
      'บริการป้องกันการโจมตี Distributed Denial of Service (DDoS) โดยมี Shield Standard เปิดให้ฟรีอัตโนมัติสำหรับลูกค้า AWS ทุกคน และ Shield Advanced สำหรับองค์กรที่ต้องการการป้องกันขั้นสูง',
    analogyTh: 'เหมือนโล่กันคลื่น Traffic ปลอมที่พยายามถล่มให้เว็บล่ม',
    moduleId: 'module-04',
    sectionRef: 'Section 4.4',
  },
  {
    id: 'aws-waf',
    termEn: 'AWS WAF',
    pronunciationTh: 'เอดับเบิลยูเอส แวฟ',
    shortTh: 'Web Application Firewall กรองคำขออันตรายระดับเว็บ',
    explanationTh:
      'ไฟร์วอลล์สำหรับเว็บแอปพลิเคชัน ช่วยตรวจจับและบล็อกรูปแบบการโจมตีเว็บยอดฮิต เช่น SQL Injection และ Cross-Site Scripting (XSS)',
    analogyTh: 'เหมือนเครื่องสแกนตรวจอาวุธหน้าประตูเว็บ คัดกรองคำขออันตรายออกก่อนถึงตัวแอป',
    moduleId: 'module-04',
    sectionRef: 'Section 4.4',
  },
  {
    id: 'aws-kms',
    termEn: 'AWS KMS',
    pronunciationTh: 'เอดับเบิลยูเอส เคเอ็มเอส',
    shortTh: 'บริการสร้างและจัดการกุญแจเข้ารหัสข้อมูลบน AWS',
    explanationTh:
      'Key Management Service ใช้สร้าง จัดการ และควบคุมกุญแจเข้ารหัส (Encryption Keys) เพื่อปกป้องข้อมูลแบบ Encryption at Rest บน S3, EBS และ RDS',
    analogyTh: 'เหมือนตู้เซฟนิรภัยสำหรับเก็บรักษาและแจกจ่ายแม่กุญแจเข้ารหัสไฟล์ทั้งหมดของบริษัท',
    moduleId: 'module-04',
    sectionRef: 'Section 4.5',
  },
  {
    id: 'aws-artifact',
    termEn: 'AWS Artifact',
    pronunciationTh: 'เอดับเบิลยูเอส อาร์ติแฟกต์',
    shortTh: 'ศูนย์ดาวน์โหลดเอกสารใบรับรองมาตรฐาน Compliance ของ AWS',
    explanationTh:
      'พอร์ทัลแบบ Self-service สำหรับดาวน์โหลดรายงานการตรวจสอบความปลอดภัยและใบรับรองมาตรฐานของ AWS เช่น ISO 27001, SOC และ PCI-DSS ไปยื่นให้ผู้ตรวจสอบ',
    analogyTh: 'เหมือนแฟ้มรวมใบเซอร์และใบรับรองมาตรฐานทั้งหมดของ AWS ที่กดดาวน์โหลดได้เองทันที',
    moduleId: 'module-04',
    sectionRef: 'Section 4.6',
  },
  {
    id: 'aws-config',
    termEn: 'AWS Config',
    pronunciationTh: 'เอดับเบิลยูเอส คอนฟิก',
    shortTh: 'ติดตามประวัติการตั้งค่าทรัพยากร AWS และตรวจว่าตรงตามกฎความปลอดภัยหรือไม่',
    explanationTh:
      'บริการที่บันทึกประวัติการเปลี่ยนแปลงค่าตั้งค่า (Configuration) ของทรัพยากร AWS แบบต่อเนื่อง พร้อมตรวจสอบอัตโนมัติว่ายังสอดคล้องกับกฎ Compliance และนโยบายความปลอดภัยขององค์กรหรือไม่',
    analogyTh:
      'เหมือนระบบตรวจเช็กมาตรฐานโรงงานที่บันทึกทุกครั้งที่มีคนปรับสวิตช์เครื่องจักร พร้อมแจ้งเตือนทันทีถ้าตั้งค่าผิดกฎ',
    moduleId: 'module-04',
    sectionRef: 'Section 4.6',
  },
];

export const GLOSSARY_MAP: Record<string, GlossaryEntry> = Object.fromEntries(
  GLOSSARY_ENTRIES.map((entry) => [entry.id, entry])
);
