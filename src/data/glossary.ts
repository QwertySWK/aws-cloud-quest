import type { GlossaryEntry } from '../types/course';

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  // Module 1: Cloud Concepts Overview
  {
    id: 'cloud-computing',
    termEn: 'Cloud Computing',
    pronunciationTh: 'คลาวด์ คอมพิวติ้ง',
    shortTh: 'เช่าทรัพยากรไอทีผ่านเน็ต จ่ายตามจริง',
    explanationTh:
      'เช่าใช้ Server, Storage และ Database ผ่านเน็ต\nเปิดใช้ได้ทันที และจ่ายตามเวลาที่ใช้จริงเท่านั้น',
    analogyTh:
      'เหมือนใช้ไฟบ้าน เสียบปลั๊กจ่ายตามมิเตอร์\nไม่ต้องซื้อเครื่องปั่นไฟมาตั้งเอง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'on-demand',
    termEn: 'On-Demand',
    pronunciationTh: 'ออน-ดีมานด์',
    shortTh: 'อยากใช้เมื่อไร กดเปิดได้ทันที',
    explanationTh:
      'กดสร้างหรือเปิดเครื่องได้ในไม่กี่วินาที\nไม่ต้องรอสั่งซื้อและติดตั้งเครื่องเป็นสัปดาห์',
    analogyTh:
      'เหมือนสั่งอาหารเดลิเวอรี หิวเมื่อไรกดสั่งได้ทันที\nไม่ต้องออกไปซื้อวัตถุดิบมาทำเอง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'pay-as-you-go',
    termEn: 'Pay-as-you-go',
    pronunciationTh: 'เพย์-แอส-ยู-โก',
    shortTh: 'ใช้เท่าไร จ่ายเท่านั้น',
    explanationTh:
      'คิดเงินตามทรัพยากรและเวลาที่เปิดใช้จริง\nปิดเครื่องเมื่อไรหยุดคิดเงินทันที ไม่มีสัญญาผูกมัด',
    analogyTh:
      'เหมือนเช่ารถรายชั่วโมง ขับเท่าไรจ่ายเท่านั้น\nไม่ต้องผ่อนซื้อรถทั้งคัน',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'infrastructure-as-software',
    termEn: 'Infrastructure as Software',
    pronunciationTh: 'อินฟราสตรัคเจอร์ แอส ซอฟต์แวร์',
    shortTh: 'จัดการเครื่อง Server เหมือน Software',
    explanationTh:
      'เปลี่ยนเครื่องจริงที่ต้องเดินสายติดตั้งเอง\nให้กดสร้าง แก้ไข หรือลบทิ้งได้ผ่านโค้ดและหน้าเว็บ',
    analogyTh:
      'เหมือนสร้างบ้านในเกม Minecraft\nคลิกเดียวก็สร้างใหม่หรือรื้อทิ้งได้ทันที',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'iaas',
    termEn: 'IaaS (Infrastructure as a Service)',
    pronunciationTh: 'ไอ-แอส',
    shortTh: 'เช่าเครื่องเสมือน ปรับแต่งเองได้เต็มที่',
    explanationTh:
      'AWS ดูแลเครื่องจริงและห้อง Server ให้\nส่วนเราเลือก OS และลงโปรแกรมเอง เช่น EC2',
    analogyTh:
      'เหมือนเช่าห้องเปล่าพร้อมน้ำไฟ\nจัดเฟอร์นิเจอร์และดูแลภายในเองได้ทั้งหมด',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'paas',
    termEn: 'PaaS (Platform as a Service)',
    pronunciationTh: 'แพส',
    shortTh: 'เช่าแพลตฟอร์ม โฟกัสแค่โค้ดและ Data',
    explanationTh:
      'AWS ดูแลทั้งเครื่องจริงและ OS ให้ครบ\nเราแค่อัปโหลดโค้ดขึ้นรัน เช่น Elastic Beanstalk',
    analogyTh:
      'เหมือนเช่าคอนโดพร้อมเฟอร์นิเจอร์ครบ\nหิ้วกระเป๋าเข้ามาอยู่ได้เลยไม่ต้องแต่งห้อง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'saas',
    termEn: 'SaaS (Software as a Service)',
    pronunciationTh: 'แซส',
    shortTh: 'Software สำเร็จรูป ล็อกอินใช้ได้เลย',
    explanationTh:
      'ผู้ให้บริการดูแลครบทุกชั้นตั้งแต่ Server ยันแอป\nผู้ใช้แค่ล็อกอินเข้าใช้งานได้ทันที เช่น Gmail',
    analogyTh:
      'เหมือนกินข้าวที่ร้านอาหาร นั่งโต๊ะสั่งได้เลย\nไม่ต้องทำครัวหรือล้างจานเอง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'cloud-based-deployment',
    termEn: 'Cloud-based Deployment',
    pronunciationTh: 'คลาวด์-เบส ดีพลอยเมนต์',
    shortTh: 'รันระบบทั้งหมดไว้บน Cloud 100%',
    explanationTh:
      'แอปและโครงสร้างพื้นฐานทั้งหมดอยู่บน Cloud\nไม่ว่าจะสร้างใหม่ตั้งแต่ศูนย์หรือย้ายมาจากเครื่องเดิม',
    analogyTh:
      'เหมือนร้านค้าออนไลน์เต็มตัว ไม่มีหน้าร้านจริง\nใช้ระบบออนไลน์ครบทุกขั้นตอน',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'on-premises',
    termEn: 'On-Premises (Private Cloud)',
    pronunciationTh: 'ออน-พรีมิสเซส',
    shortTh: 'ตั้งและดูแล Server เองในองค์กร',
    explanationTh:
      'รันระบบทั้งหมดในห้อง Datacenter ของบริษัทเอง\nมักใช้เมื่อมีกฎหมายเข้มงวดหรือมีเครื่องเดิมอยู่แล้ว',
    analogyTh:
      'เหมือนทำครัวและห้องเก็บของไว้ในบ้านเอง\nคุมได้ 100% แต่ต้องจ่ายค่าดูแลเองทั้งหมด',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'hybrid-deployment',
    termEn: 'Hybrid Deployment',
    pronunciationTh: 'ไฮบริด ดีพลอยเมนต์',
    shortTh: 'เชื่อมระบบ Cloud เข้ากับเครื่องในตึก',
    explanationTh:
      'เชื่อม Server เดิมในองค์กรให้ทำงานคู่กับ Cloud\nเหมาะกับองค์กรที่ทยอยย้ายระบบหรือมีข้อมูลลับ',
    analogyTh:
      'เหมือนเก็บเอกสารสำคัญไว้ที่ออฟฟิศเดิม\nแล้วเช่าโกดัง Cloud ช่วยรับออเดอร์ตอนขายดี',
    moduleId: 'module-01',
    sectionRef: 'Section 1.1',
  },
  {
    id: 'capex',
    termEn: 'CapEx (Capital Expense)',
    pronunciationTh: 'แคป-เอ็กซ์',
    shortTh: 'จ่ายเงินก้อนใหญ่ลงทุนล่วงหน้า',
    explanationTh:
      'ต้องควักเงินก้อนซื้อ Server และสร้างห้องแอร์ก่อน\nทั้งที่ยังไม่รู้แน่ชัดว่าจะมีคนใช้งานจริงเท่าไร',
    analogyTh:
      'เหมือนซื้อรถด้วยเงินสดก้อนใหญ่\nทั้งที่ยังไม่รู้ว่าจะได้ขับบ่อยแค่ไหน',
    moduleId: 'module-01',
    sectionRef: 'Section 1.2',
  },
  {
    id: 'opex',
    termEn: 'OpEx (Variable Expense)',
    pronunciationTh: 'ออป-เอ็กซ์',
    shortTh: 'ค่าใช้จ่ายปรับตามการใช้งานจริง',
    explanationTh:
      'จ่ายเฉพาะเวลาที่ใช้งานจริงเป็นรายชม. หรือรายวินาที\nไม่ต้องลงเงินก้อนใหญ่และคุมงบได้ยืดหยุ่นกว่า',
    analogyTh:
      'เหมือนเรียก Grab เฉพาะวันที่ต้องเดินทาง\nวันไหนอยู่บ้านก็เสีย 0 บาท',
    moduleId: 'module-01',
    sectionRef: 'Section 1.2',
  },
  {
    id: 'economies-of-scale',
    termEn: 'Economies of Scale',
    pronunciationTh: 'อีโคโนมีส์ ออฟ สเกล',
    shortTh: 'ยิ่งรวมผู้ใช้เยอะ ต้นทุนยิ่งถูกลง',
    explanationTh:
      'AWS มีลูกค้าทั่วโลก จึงซื้อเครื่องล็อตใหญ่ได้ถูก\nแล้วนำส่วนลดนั้นมาลดค่าบริการให้ลูกค้าทุกคน',
    analogyTh:
      'เหมือนรวมกลุ่มซื้อของราคาส่งยกลัง\nได้ราคาถูกกว่าต่างคนต่างซื้อทีละชิ้นมาก',
    moduleId: 'module-01',
    sectionRef: 'Section 1.2',
  },
  {
    id: 'elasticity',
    termEn: 'Elasticity',
    pronunciationTh: 'อิลาสทิซิตี้',
    shortTh: 'ขยาย-หดขนาดเครื่องอัตโนมัติตามโหลด',
    explanationTh:
      'เพิ่มจำนวน Server อัตโนมัติเมื่อคนเข้าเว็บเยอะ\nและลดลงทันทีเมื่อคนน้อย ไม่ต้องเดาสเปกไว้ก่อน',
    analogyTh:
      'เหมือนยางยืดที่ขยายรับคนตอน Flash Sale\nแล้วหดกลับทันทีเมื่อจบโปรโมชัน',
    moduleId: 'module-01',
    sectionRef: 'Section 1.2',
  },
  {
    id: 'agility',
    termEn: 'Agility',
    pronunciationTh: 'อะจิลิตี้',
    shortTh: 'คล่องตัว ทดลองและออกฟีเจอร์ไว',
    explanationTh:
      'เปิดเครื่องทดลองไอเดียใหม่ได้ในไม่กี่นาที\nไม่ต้องรอจัดซื้อเครื่องเป็นเดือน ลองผิดลองถูกได้ไว',
    analogyTh:
      'เหมือนเช่าสตูดิโอที่กดจองแล้วถ่ายได้ใน 5 นาที\nไม่ต้องรอสร้างตึกเอง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.2',
  },
  {
    id: 'aws-console',
    termEn: 'AWS Management Console',
    pronunciationTh: 'เอดับเบิลยูเอส แมเนจเมนต์ คอนโซล',
    shortTh: 'หน้าเว็บจัดการ AWS แบบกดคลิก',
    explanationTh:
      'ควบคุมบริการ AWS ผ่านหน้าเว็บที่ใช้งานง่ายที่สุด\nเหมาะกับมือใหม่และงานที่ทำเป็นครั้งคราว',
    analogyTh:
      'เหมือนแอปธนาคารบนมือถือ มีปุ่มให้กดชัดเจน\nเข้าใจง่าย ไม่ต้องพิมพ์คำสั่งเอง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.3',
  },
  {
    id: 'aws-cli',
    termEn: 'AWS CLI (Command Line Interface)',
    pronunciationTh: 'เอดับเบิลยูเอส ซีแอลไอ',
    shortTh: 'สั่งงาน AWS ผ่านคำสั่งใน Terminal',
    explanationTh:
      'พิมพ์คำสั่งใน Terminal เพื่อคุมบริการ AWS ได้ไว\nเหมาะกับเขียน Script ทำงานซ้ำๆ แบบอัตโนมัติ',
    analogyTh:
      'เหมือนคีย์ลัดชุดใหญ่ รันคำสั่งเดียว\nสร้าง Server 50 เครื่องเสร็จพร้อมกันทันที',
    moduleId: 'module-01',
    sectionRef: 'Section 1.3',
  },
  {
    id: 'aws-sdk',
    termEn: 'AWS SDK (Software Development Kit)',
    pronunciationTh: 'เอดับเบิลยูเอส เอสดีเค',
    shortTh: 'ชุดไลบรารีเชื่อม AWS จากโค้ดแอป',
    explanationTh:
      'ชุดไลบรารีสำหรับภาษา Python, JS หรือ Java\nให้ตัวแอปสั่งงาน AWS เช่น อัปโหลดไฟล์ S3 ได้เลย',
    analogyTh:
      'เหมือนปลั๊กแปลงที่ช่วยให้โค้ดในแอปของคุณ\nคุยและสั่งงานบริการ AWS ได้โดยตรง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.3',
  },
  {
    id: 'aws-caf',
    termEn: 'AWS CAF (Cloud Adoption Framework)',
    pronunciationTh: 'เอดับเบิลยูเอส แคฟ',
    shortTh: 'คู่มือวางแผนพาองค์กรขึ้น Cloud',
    explanationTh:
      'กรอบแนวทางจาก AWS ที่ช่วยให้ย้ายขึ้น Cloud ครบทุกด้าน\nแบ่งเป็น 6 มุมมองในฝั่ง Business และ Technical',
    analogyTh:
      'เหมือนเช็กลิสต์ย้ายบ้านฉบับมืออาชีพ\nแบ่งหน้าที่ชัดทั้งฝ่ายงบ ฝ่ายคน และทีมช่าง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.4',
  },
  {
    id: 'caf-business-perspectives',
    termEn: 'Business Capabilities (CAF)',
    pronunciationTh: 'บิสซิเนส เคพาบิลิตี้ส์',
    shortTh: '3 มุมมองธุรกิจ: Business, People, Governance',
    explanationTh:
      'ดูแลภาพรวมธุรกิจ ความคุ้มค่า พัฒนาทักษะพนักงาน\nรวมถึงคุมงบประมาณและการบริหารความเสี่ยง',
    analogyTh:
      'เหมือนทีมผู้บริหาร ฝ่ายบุคคล และฝ่ายบัญชี\nที่ดูว่าขึ้น Cloud แล้วคุ้มค่าและคนพร้อมไหม',
    moduleId: 'module-01',
    sectionRef: 'Section 1.4',
  },
  {
    id: 'caf-technical-perspectives',
    termEn: 'Technical Capabilities (CAF)',
    pronunciationTh: 'เทคนิคอล เคพาบิลิตี้ส์',
    shortTh: '3 มุมมองเทคนิค: Platform, Security, Operations',
    explanationTh:
      'ดูแลการออกแบบสถาปัตยกรรม ความปลอดภัยระบบ\nรวมถึงการรันงานประจำวันและกู้คืนเมื่อมีปัญหา',
    analogyTh:
      'เหมือนทีมวิศวกร ทีมความปลอดภัย และ IT Ops\nที่ลงมือสร้างและคอยเฝ้าระวังระบบจริง',
    moduleId: 'module-01',
    sectionRef: 'Section 1.4',
  },
  // Module 2: Cloud Economics and Billing
  {
    id: 'cost-drivers',
    termEn: '3 Cost Drivers',
    pronunciationTh: 'ทรี คอสต์ ไดรเวอร์ส',
    shortTh: '3 ปัจจัยหลักที่คิดค่าบริการบน AWS',
    explanationTh:
      'ค่าใช้จ่ายหลักมาจาก Compute, Storage\nและ Data Transfer ขาออก (ขาเข้ามักฟรี)',
    analogyTh:
      'เหมือนค่าออฟฟิศที่คิดจากขนาดห้อง\nพื้นที่โกดังเก็บของ และค่าส่งพัสดุขาออก',
    moduleId: 'module-02',
    sectionRef: 'Section 2.1',
  },
  {
    id: 'aws-free-tier',
    termEn: 'AWS Free Tier',
    pronunciationTh: 'เอดับเบิลยูเอส ฟรี เทียร์',
    shortTh: 'สิทธิ์ทดลองใช้ AWS ฟรีตามโควตา',
    explanationTh:
      'แบ่งเป็น 3 แบบคือ Always Free ฟรีตลอด\n12 Months Free และ Short-term Trials ทดลองสั้น',
    analogyTh:
      'เหมือนสิทธิ์ชิมฟรีและโปรทดลองใช้งาน\nก่อนตัดสินใจจ่ายเงินจริง',
    moduleId: 'module-02',
    sectionRef: 'Section 2.1',
  },
  {
    id: 'aws-pricing-calculator',
    termEn: 'AWS Pricing Calculator',
    pronunciationTh: 'เอดับเบิลยูเอส ไพรซิ่ง แคลคิวเลเตอร์',
    shortTh: 'เครื่องมือคำนวณงบ AWS ล่วงหน้า',
    explanationTh:
      'ช่วยจำลองและประเมินค่าใช้จ่ายรายเดือนล่วงหน้า\nก่อนลงมือกดเปิดใช้งานทรัพยากร AWS จริง',
    analogyTh:
      'เหมือนเครื่องคิดเลขประเมินราคาก่อสร้าง\nให้เห็นงบคร่าวๆ ก่อนลงมือสร้างบ้านจริง',
    moduleId: 'module-02',
    sectionRef: 'Section 2.1',
  },
  {
    id: 'tco',
    termEn: 'TCO (Total Cost of Ownership)',
    pronunciationTh: 'ทีซีโอ',
    shortTh: 'ต้นทุนรวมทั้งหมดตลอดอายุการใช้งาน',
    explanationTh:
      'คิดต้นทุนครบทั้งราคาเครื่อง ค่าไฟ แอร์ พื้นที่\nและค่าจ้างคนดูแล เพื่อเทียบ On-Premises กับ AWS',
    analogyTh:
      'เหมือนเทียบซื้อรถที่ไม่ดูแค่ราคารถ\nแต่รวมค่าน้ำมัน ประกัน และค่าซ่อมตลอด 3–5 ปี',
    moduleId: 'module-02',
    sectionRef: 'Section 2.2',
  },
  {
    id: 'aws-organizations',
    termEn: 'AWS Organizations',
    pronunciationTh: 'เอดับเบิลยูเอส ออร์แกไนเซชันส์',
    shortTh: 'จัดการบัญชี AWS หลายบัญชีจากจุดเดียว',
    explanationTh:
      'รวมหลายบัญชีมาจัดกลุ่มเป็น OUs จากศูนย์กลาง\nช่วยรวมบิลค่าใช้จ่ายและคุมสิทธิ์ด้วย SCP ได้ง่าย',
    analogyTh:
      'เหมือนสำนักงานใหญ่ที่คุมทุกสาขาได้จากที่เดียว\nแยกแผนกชัดเจนและจ่ายบิลรวมกันได้',
    moduleId: 'module-02',
    sectionRef: 'Section 2.3',
  },
  {
    id: 'consolidated-billing',
    termEn: 'Consolidated Billing',
    pronunciationTh: 'คอนโซลิเดเต็ด บิลลิ่ง',
    shortTh: 'รวมบิลทุกบัญชี + ได้ส่วนลดปริมาณ',
    explanationTh:
      'รวมทุกบัญชีลูกมาออกเป็นใบแจ้งหนี้เดียว\nและนับยอดใช้รวมกันเพื่อรับ Volume Discount ถูกลง',
    analogyTh:
      'เหมือนสั่งของรวมกันทั้งออฟฟิศในบิลเดียว\nยอดถึงเกณฑ์ก็ได้ราคาส่งกันทุกคน',
    moduleId: 'module-02',
    sectionRef: 'Section 2.3',
  },
  {
    id: 'scp',
    termEn: 'SCP (Service Control Policy)',
    pronunciationTh: 'เอสซีพี',
    shortTh: 'กฎคุมเพดานสิทธิ์ระดับบัญชีและ OU',
    explanationTh:
      'กำหนดจากส่วนกลางว่าบัญชีลูกไหนทำอะไรได้หรือห้ามทำ\nเช่น บล็อกแผนก Dev ไม่ให้เปิดเครื่อง GPU แพง',
    analogyTh:
      'เหมือนล็อกวงเงินบัตรเครดิตบริษัท\nคุมได้ว่าแผนกไหนรูดซื้อของประเภทไหนได้บ้าง',
    moduleId: 'module-02',
    sectionRef: 'Section 2.3',
  },
  {
    id: 'aws-cost-explorer',
    termEn: 'AWS Cost Explorer',
    pronunciationTh: 'เอดับเบิลยูเอส คอสต์ เอ็กซ์พลอเรอร์',
    shortTh: 'กราฟดูรายจ่ายย้อนหลังและคาดการณ์',
    explanationTh:
      'เปิดดูกราฟค่าใช้จ่ายย้อนหลังได้สูงสุด 12–13 เดือน\nพร้อมคาดการณ์แนวโน้มรายจ่ายในอนาคตได้สะดวก',
    analogyTh:
      'เหมือนกราฟสรุปรายจ่ายในแอปธนาคาร\nดูได้ทันทีว่าเดือนไหนใช้หมวดไหนเยอะสุด',
    moduleId: 'module-02',
    sectionRef: 'Section 2.4',
  },
  {
    id: 'aws-budgets',
    termEn: 'AWS Budgets',
    pronunciationTh: 'เอดับเบิลยูเอส บัดเจ็ตส์',
    shortTh: 'ตั้งเพดานงบและแจ้งเตือนก่อนบานปลาย',
    explanationTh:
      'กำหนดงบประมาณรายเดือนแล้วส่งอีเมลเตือนทันที\nเมื่อยอดใช้จริงหรือยอดคาดการณ์ใกล้เกินงบ',
    analogyTh:
      'เหมือนตั้งแจ้งเตือนในแอปว่าถ้าใช้เกิน 5,000 บาท\nให้เด้งเตือนทันทีก่อนงบบานปลาย',
    moduleId: 'module-02',
    sectionRef: 'Section 2.4',
  },
  {
    id: 'aws-cur',
    termEn: 'AWS Cost & Usage Report',
    pronunciationTh: 'เอดับเบิลยูเอส คอสต์ แอนด์ ยูเซจ รีพอร์ต',
    shortTh: 'ไฟล์รายงานบิลละเอียดสุดระดับรายชม.',
    explanationTh:
      'ชุดข้อมูลค่าใช้จ่ายที่ละเอียดที่สุดของ AWS\nส่งออกเป็นไฟล์ CSV หรือ Parquet ลง S3 ไปทำ BI ต่อ',
    analogyTh:
      'เหมือนใบเสร็จรายการละเอียดยิบทุกบรรทัด\nให้ฝ่ายบัญชีดึงไปวิเคราะห์ต่อใน Excel ได้',
    moduleId: 'module-02',
    sectionRef: 'Section 2.4',
  },
  {
    id: 'tam',
    termEn: 'TAM (Technical Account Manager)',
    pronunciationTh: 'แทม',
    shortTh: 'วิศวกรที่ปรึกษาจาก AWS สำหรับองค์กร',
    explanationTh:
      'ผู้เชี่ยวชาญ AWS ที่ช่วยวางแผนระบบเชิงรุก\nEnterprise ได้แบบประจำทีม ส่วน On-Ramp ได้แบบแชร์',
    analogyTh:
      'เหมือนมีวิศวกรมือโปรจาก AWS\nมานั่งเป็นที่ปรึกษาช่วยดูแลระบบให้ทีมคุณ',
    moduleId: 'module-02',
    sectionRef: 'Section 2.5',
  },
  // Module 3: AWS Global Infrastructure Overview
  {
    id: 'aws-region',
    termEn: 'AWS Region',
    pronunciationTh: 'เอดับเบิลยูเอส รีเจียน',
    shortTh: 'พื้นที่ภูมิศาสตร์ที่ตั้งกลุ่ม Data Center',
    explanationTh:
      'พื้นที่จริงทั่วโลก เช่น ไทย ap-southeast-7 หรือสิงคโปร์\nแต่ละ Region แยกอิสระและมีอย่างน้อย 3 AZs ภายใน',
    analogyTh:
      'เหมือนสาขาหลักของบริษัทในแต่ละประเทศ\nเช่น สาขาไทย สาขาสิงคโปร์ หรือสาขาญี่ปุ่น',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'availability-zone',
    termEn: 'Availability Zone (AZ)',
    pronunciationTh: 'อะเวละบิลิตี้ โซน',
    shortTh: 'กลุ่ม Data Center อิสระใน Region เดียวกัน',
    explanationTh:
      'โซนย่อยใน Region ที่แยกไฟฟ้า แอร์ และ Network ขาดจากกัน\nช่วยกันไม่ให้ไฟดับจุดเดียวทำระบบล่มทั้งหมด',
    analogyTh:
      'เหมือนตึกคนละหลังในเมืองเดียวกัน\nถ้าตึก A ไฟดับ ตึก B ก็ยังทำงานต่อได้ทันที',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'high-availability',
    termEn: 'High Availability',
    pronunciationTh: 'ไฮ อะเวละบิลิตี้',
    shortTh: 'ระบบพร้อมใช้งานสูง ล่มยาก ทำงานต่อเนื่อง',
    explanationTh:
      'ออกแบบให้ระบบยังทำงานต่อได้แม้บางส่วนขัดข้อง\nเช่น วางแอปกระจายหลาย AZs ภายใน Region เดียวกัน',
    analogyTh:
      'เหมือนร้านที่มีเครื่องชงกาแฟ 2 เครื่อง\nเครื่องหนึ่งเสีย อีกเครื่องยังขายต่อได้ไม่สะดุด',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'edge-location',
    termEn: 'Edge Location',
    pronunciationTh: 'เอดจ์ โลเคชัน',
    shortTh: 'จุดแคชไฟล์ใกล้ผู้ใช้ทั่วโลก ลดหน่วง',
    explanationTh:
      'จุดเชื่อมต่อย่อยของ AWS ตามเมืองใหญ่ทั่วโลก\nเก็บแคชภาพและวิดีโอไว้ใกล้ผู้ใช้เพื่อให้โหลดไวที่สุด',
    analogyTh:
      'เหมือนร้านสะดวกซื้อปากซอย ใกล้บ้านสุดๆ\nไม่ต้องขับรถไปถึงโรงงานใหญ่ก็ได้ของทันที',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'amazon-cloudfront',
    termEn: 'Amazon CloudFront',
    pronunciationTh: 'อเมซอน คลาวด์ฟรอนต์',
    shortTh: 'บริการ CDN ส่งไฟล์ผ่าน Edge Locations',
    explanationTh:
      'นำสำเนาไฟล์ภาพและวิดีโอไปแคชไว้ตาม Edge Locations\nใกล้ตัวผู้ชม ช่วยลด Latency และทำให้เว็บโหลดไวมาก',
    analogyTh:
      'เหมือนศูนย์กระจายสินค้าด่วนทุกจังหวัด\nสต็อกของขายดีไว้ใกล้บ้านลูกค้า ส่งถึงไวทันใจ',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'amazon-route53',
    termEn: 'Amazon Route 53',
    pronunciationTh: 'อเมซอน เราต์ ฟิฟตี้ทรี',
    shortTh: 'บริการ DNS แปลงชื่อเว็บและนำทางผู้ใช้',
    explanationTh:
      'บริการ DNS บนเครือข่าย Edge Locations ทั่วโลก\nช่วยแปลงชื่อโดเมนเป็น IP และพาผู้ใช้ไปเครื่องที่เร็วสุด',
    analogyTh:
      'เหมือนสมุดโทรศัพท์ผสม GPS นำทาง\nคอยบอกเบราว์เซอร์ว่าต้องวิ่งไป Server เครื่องไหน',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'latency',
    termEn: 'Latency',
    pronunciationTh: 'เลเทนซี่',
    shortTh: 'เวลาหน่วงในการส่งข้อมูลไป-กลับ',
    explanationTh:
      'ระยะเวลาที่ข้อมูลวิ่งจากผู้ใช้ไป Server และส่งกลับ\nยิ่งอยู่ใกล้ผู้ใช้ Latency ยิ่งต่ำและเว็บยิ่งตอบสนองไว',
    analogyTh:
      'เหมือนเวลารออาหารมาเสิร์ฟ\nยิ่งร้านอยู่ใกล้บ้าน อาหารยิ่งมาถึงโต๊ะเร็วขึ้น',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  {
    id: 'data-residency',
    termEn: 'Data Residency & Compliance',
    pronunciationTh: 'ดาต้า เรสซิเดนซี่ แอนด์ คอมพลายแอนซ์',
    shortTh: 'กฎหมายบังคับพื้นที่จัดเก็บข้อมูล',
    explanationTh:
      'ปัจจัยแรกสุดในการเลือก Region เมื่อกฎหมายบังคับ\nให้เก็บและประมวลผลข้อมูลลูกค้าในประเทศที่กำหนดเท่านั้น',
    analogyTh:
      'เหมือนเอกสารราชการของประเทศไหน\nต้องเก็บไว้ในตู้เซฟประเทศนั้น ห้ามส่งออกนอกประเทศ',
    moduleId: 'module-03',
    sectionRef: 'Section 3.1',
  },
  // Module 4: AWS Cloud Security
  {
    id: 'shared-responsibility',
    termEn: 'Shared Responsibility Model',
    pronunciationTh: 'แชร์ด รีสปอนซิบิลิตี้ โมเดล',
    shortTh: 'AWS ดูแลตัว Cloud · เราดูแลของใน Cloud',
    explanationTh:
      'AWS ดูแลโครงสร้างพื้นฐาน ห้องเครื่อง และ Hypervisor\nส่วนเราดูแลข้อมูล IAM, Firewall และ Guest OS บน EC2',
    analogyTh:
      'เหมือนเช่าคอนโด นิติฯ ดูแลตัวตึกและ รปภ.\nส่วนคุณต้องล็อกประตูห้องและเก็บของมีค่าเอง',
    moduleId: 'module-04',
    sectionRef: 'Section 4.1',
  },
  {
    id: 'aws-iam',
    termEn: 'AWS IAM',
    pronunciationTh: 'เอดับเบิลยูเอส ไอเอเอ็ม',
    shortTh: 'ระบบจัดการผู้ใช้และสิทธิ์เข้าถึง AWS',
    explanationTh:
      'ใช้สร้าง Users, Groups, Roles และ Policies\nเพื่อคุมให้ชัดเจนว่าใครเข้าถึงบริการ AWS ตัวไหนได้บ้าง',
    analogyTh:
      'เหมือนระบบคีย์การ์ดออฟฟิศ\nกำหนดได้ว่าบัตรแต่ละใบเปิดเข้าห้องไหนได้บ้าง',
    moduleId: 'module-04',
    sectionRef: 'Section 4.2',
  },
  {
    id: 'least-privilege',
    termEn: 'Principle of Least Privilege',
    pronunciationTh: 'ลีสต์ พริวิเลจ',
    shortTh: 'ให้สิทธิ์เท่าที่จำเป็นต้องใช้ทำงาน',
    explanationTh:
      'แจกสิทธิ์ผู้ใช้หรือแอปเฉพาะส่วนที่จำเป็นต้องใช้จริง\nช่วยลดความเสียหายหากบัญชีถูกแฮกหรือเผลอกดลบ',
    analogyTh:
      'เหมือนให้กุญแจเฉพาะห้องที่พนักงานทำงาน\nไม่ได้แจกกุญแจตู้เซฟใหญ่ให้ทุกคนถือ',
    moduleId: 'module-04',
    sectionRef: 'Section 4.2',
  },
  {
    id: 'iam-role',
    termEn: 'IAM Role',
    pronunciationTh: 'ไอเอเอ็ม โรล',
    shortTh: 'สิทธิ์ชั่วคราว ไม่ต้องฝัง Access Key',
    explanationTh:
      'มอบสิทธิ์ชั่วคราวให้ EC2, Lambda หรือผู้ใช้ข้ามบัญชี\nใช้งานได้อย่างปลอดภัยโดยไม่ต้องเก็บคีย์ถาวรในโค้ด',
    analogyTh:
      'เหมือนบัตร Visitor ชั่วคราวให้ช่างสวมเข้าห้อง Server\nทำงานเสร็จก็คืน ไม่ต้องให้คีย์การ์ดถาวร',
    moduleId: 'module-04',
    sectionRef: 'Section 4.2',
  },
  {
    id: 'mfa',
    termEn: 'MFA (Multi-Factor Authentication)',
    pronunciationTh: 'เอ็มเอฟเอ',
    shortTh: 'ยืนยันตัวตน 2 ชั้นขึ้นไปก่อนล็อกอิน',
    explanationTh:
      'เพิ่มชั้นความปลอดภัยจากรหัสผ่านด้วย OTP 6 หลัก\nหรือ Hardware Key บัญชี Root User ต้องเปิดเสมอ',
    analogyTh:
      'เหมือนต้องใช้ทั้งกุญแจบ้านและรหัสผ่านหน้าประตู\nถึงจะเปิดเข้าบ้านได้ ปลอดภัยขึ้นสองเท่า',
    moduleId: 'module-04',
    sectionRef: 'Section 4.3',
  },
  {
    id: 'aws-cloudtrail',
    termEn: 'AWS CloudTrail',
    pronunciationTh: 'เอดับเบิลยูเอส คลาวด์เทรล',
    shortTh: 'บันทึกประวัติการเรียก API ทั้งบัญชี',
    explanationTh:
      'เก็บ Audit Log ว่าใครทำอะไร เมื่อไร จาก IP ไหน\nช่วยให้ตรวจสอบย้อนหลังได้ทันทีเมื่อเกิดเหตุผิดปกติ',
    analogyTh:
      'เหมือนกล้องวงจรปิดและสมุดลงชื่อเข้า-ออก\nบันทึกทุกความเคลื่อนไหวไว้เช็กย้อนหลังได้ตลอด',
    moduleId: 'module-04',
    sectionRef: 'Section 4.4',
  },
  {
    id: 'aws-shield',
    termEn: 'AWS Shield',
    pronunciationTh: 'เอดับเบิลยูเอส ชิลด์',
    shortTh: 'เกราะป้องกันการโจมตีแบบ DDoS',
    explanationTh:
      'ป้องกันการยิง Traffic ถล่มระบบ โดย Shield Standard\nเปิดฟรีอัตโนมัติให้ทุกบัญชี AWS ตั้งแต่เริ่มต้น',
    analogyTh:
      'เหมือนโล่กันคลื่น Traffic ปลอมจำนวนมหาศาล\nที่พยายามถล่มเข้ามาทำให้เว็บล่ม',
    moduleId: 'module-04',
    sectionRef: 'Section 4.4',
  },
  {
    id: 'aws-waf',
    termEn: 'AWS WAF',
    pronunciationTh: 'เอดับเบิลยูเอส แวฟ',
    shortTh: 'Firewall คัดกรองคำขออันตรายหน้าเว็บ',
    explanationTh:
      'Web Application Firewall ที่ช่วยตรวจจับและบล็อก\nการโจมตีระดับเว็บ เช่น SQL Injection และ XSS',
    analogyTh:
      'เหมือนเครื่องสแกนตรวจอาวุธหน้าประตูเว็บ\nคัดกรองคำขออันตรายออกก่อนถึงตัวแอป',
    moduleId: 'module-04',
    sectionRef: 'Section 4.4',
  },
  {
    id: 'aws-kms',
    termEn: 'AWS KMS',
    pronunciationTh: 'เอดับเบิลยูเอส เคเอ็มเอส',
    shortTh: 'สร้างและจัดการกุญแจเข้ารหัสข้อมูล',
    explanationTh:
      'Key Management Service ใช้สร้างและหมุนเวียนกุญแจ\nสำหรับ Encryption at Rest บน S3, EBS และ RDS',
    analogyTh:
      'เหมือนตู้เซฟนิรภัยที่เก็บรักษาและจัดการ\nแม่กุญแจเข้ารหัสไฟล์ทั้งหมดของบริษัท',
    moduleId: 'module-04',
    sectionRef: 'Section 4.5',
  },
  {
    id: 'aws-artifact',
    termEn: 'AWS Artifact',
    pronunciationTh: 'เอดับเบิลยูเอส อาร์ติแฟกต์',
    shortTh: 'ศูนย์ดาวน์โหลดใบรับรอง Compliance',
    explanationTh:
      'Portal แบบ Self-service สำหรับกดดาวน์โหลดใบรับรอง\nและรายงานมาตรฐาน AWS เช่น ISO 27001 และ SOC',
    analogyTh:
      'เหมือนแฟ้มรวมใบเซอร์มาตรฐานทั้งหมดของ AWS\nที่กดดาวน์โหลดไปยื่นผู้ตรวจสอบได้เองทันที',
    moduleId: 'module-04',
    sectionRef: 'Section 4.6',
  },
  {
    id: 'aws-config',
    termEn: 'AWS Config',
    pronunciationTh: 'เอดับเบิลยูเอส คอนฟิก',
    shortTh: 'ติดตามการตั้งค่าและตรวจกฎ Compliance',
    explanationTh:
      'บันทึกประวัติการแก้ค่าตั้งค่าทรัพยากร AWS ต่อเนื่อง\nพร้อมตรวจอัตโนมัติว่ายังตรงตามกฎความปลอดภัยไหม',
    analogyTh:
      'เหมือนระบบตรวจมาตรฐานโรงงาน คอยจดทุกการปรับค่า\nและแจ้งเตือนทันทีถ้ามีจุดไหนตั้งค่าผิดกฎ',
    moduleId: 'module-04',
    sectionRef: 'Section 4.6',
  },
  // Module 5: Networking and Content Delivery
  {
    id: 'cidr-block',
    termEn: 'CIDR Block',
    pronunciationTh: 'ไซเดอร์ บล็อก',
    shortTh: 'วิธีกำหนดช่วง IP Address ให้เครือข่าย',
    explanationTh:
      'รูปแบบการเขียนช่วง IP เช่น 10.0.0.0/16\nยิ่งเลขหลัง / น้อย ยิ่งได้จำนวน IP มาก',
    analogyTh:
      'เหมือนการจองเลขที่บ้านทั้งซอยล่วงหน้า\nว่าจะแบ่งกี่แปลงให้เครื่อง Server มาอยู่',
    moduleId: 'module-05',
    sectionRef: 'Section 5.1',
  },
  {
    id: 'amazon-vpc',
    termEn: 'Amazon VPC',
    pronunciationTh: 'อเมซอน วีพีซี',
    shortTh: 'เครือข่ายส่วนตัวจำลองบน AWS Cloud',
    explanationTh:
      'เครือข่ายส่วนตัวที่แยกขาดจากลูกค้ารายอื่น\nกำหนด IP, Subnets และ Firewall เองได้หมด',
    analogyTh:
      'เหมือนรั้วหมู่บ้านส่วนตัวบนคลาวด์\nที่วางผังถนน ซอย และป้อมยามเองได้หมด',
    moduleId: 'module-05',
    sectionRef: 'Section 5.2',
  },
  {
    id: 'subnet',
    termEn: 'Subnet (Public & Private)',
    pronunciationTh: 'ซับเน็ต',
    shortTh: 'วงย่อยใน VPC แยกโซนหน้าบ้าน-หลังบ้าน',
    explanationTh:
      'แบ่งช่วง IP เป็นวงย่อยใน Availability Zone\nPublic ออกเน็ตได้ ส่วน Private ซ่อนไว้ภายใน',
    analogyTh:
      'เหมือนแบ่งตึกเป็นหน้าร้านที่ลูกค้าเข้าได้\nกับห้องเก็บเงินหลังร้านสำหรับคนในเท่านั้น',
    moduleId: 'module-05',
    sectionRef: 'Section 5.2',
  },
  {
    id: 'internet-gateway',
    termEn: 'Internet Gateway (IGW)',
    pronunciationTh: 'อินเทอร์เน็ต เกตเวย์',
    shortTh: 'ประตูเชื่อมต่อ VPC ออกสู่อินเทอร์เน็ต',
    explanationTh:
      'ประตูทางเข้า-ออกที่ติดกับ VPC เพื่อให้เครื่องใน\nPublic Subnet สื่อสารกับอินเทอร์เน็ตได้ตรงๆ',
    analogyTh:
      'เหมือนประตูใหญ่หน้าหมู่บ้านเชื่อมถนนหลวง\nถ้าไม่เปิดประตูนี้ รถข้างนอกจะเข้ามาไม่ได้',
    moduleId: 'module-05',
    sectionRef: 'Section 5.2',
  },
  {
    id: 'nat-gateway',
    termEn: 'NAT Gateway',
    pronunciationTh: 'แนต เกตเวย์',
    shortTh: 'ตัวกลางให้ Private Subnet ออกเน็ตขาเดียว',
    explanationTh:
      'วางใน Public Subnet เพื่อให้เครื่องใน Private\nออกเน็ตโหลด Patch ได้ โดยคนนอกเจาะเข้าไม่ได้',
    analogyTh:
      'เหมือนจุดรับฝากของหน้าประตูหมู่บ้าน\nคนในสั่งของข้างนอกได้ แต่คนนอกห้ามเข้าตึก',
    moduleId: 'module-05',
    sectionRef: 'Section 5.2',
  },
  {
    id: 'route-table',
    termEn: 'Route Table',
    pronunciationTh: 'เราต์ เทเบิล',
    shortTh: 'ตารางป้ายบอกทางว่า Packet ต้องวิ่งไปไหน',
    explanationTh:
      'ชุดกฎกำหนดเส้นทาง Traffic ในแต่ละ Subnet\nเช่น ส่ง 0.0.0.0/0 ออกไปที่ IGW หรือ NAT',
    analogyTh:
      'เหมือนป้ายบอกทางตามสี่แยกในหมู่บ้าน\nชี้ว่ารถคันไหนต้องออกประตูใหญ่หรือวิ่งในซอย',
    moduleId: 'module-05',
    sectionRef: 'Section 5.2',
  },
  {
    id: 'vpc-peering',
    termEn: 'VPC Peering',
    pronunciationTh: 'วีพีซี เพียริง',
    shortTh: 'เชื่อมต่อ 2 VPC คุยกันตรงผ่านสายภายใน',
    explanationTh:
      'เชื่อม 2 VPC ให้สื่อสารกันด้วย Private IP\nผ่านโครงข่ายส่วนตัว AWS ไม่ออกอินเทอร์เน็ต',
    analogyTh:
      'เหมือนสร้างสะพานเชื่อมระหว่าง 2 ตึกข้างกัน\nเดินหากันได้เลยไม่ต้องลงไปออกถนนใหญ่',
    moduleId: 'module-05',
    sectionRef: 'Section 5.3',
  },
  {
    id: 'aws-direct-connect',
    termEn: 'AWS Direct Connect',
    pronunciationTh: 'เอดับเบิลยูเอส ไดเรกต์ คอนเนกต์',
    shortTh: 'สายเชื่อมต่อส่วนตัวความเร็วสูงเข้า AWS',
    explanationTh:
      'ลากสายส่วนตัวจาก Data Center องค์กรเข้า AWS\nความเร็วคงที่ Latency ต่ำ ไม่ผ่านเน็ตสาธารณะ',
    analogyTh:
      'เหมือนสร้างทางด่วนส่วนตัวจากออฟฟิศเข้า AWS\nไม่ต้องไปรถติดรวมกับคนอื่นบนถนนสาธารณะ',
    moduleId: 'module-05',
    sectionRef: 'Section 5.3',
  },
  {
    id: 'security-group',
    termEn: 'Security Group',
    pronunciationTh: 'ซีเคียวริตี้ กรุ๊ป',
    shortTh: 'Firewall ระดับเครื่อง (Stateful · Allow เท่านั้น)',
    explanationTh:
      'คุม Traffic ระดับ EC2 Instance แบบ Stateful\nตั้งได้เฉพาะ Allow และเปิดขากลับให้อัตโนมัติ',
    analogyTh:
      'เหมือน รปภ. หน้าห้องที่จำหน้าแขกได้แม่น\nถ้าให้เข้าแล้ว ตอนเดินออกก็เปิดให้ผ่านทันที',
    moduleId: 'module-05',
    sectionRef: 'Section 5.4',
  },
  {
    id: 'network-acl',
    termEn: 'Network ACL (NACL)',
    pronunciationTh: 'เน็ตเวิร์ก เอซีแอล',
    shortTh: 'Firewall ระดับ Subnet (Stateless · Allow & Deny)',
    explanationTh:
      'กรอง Traffic ระดับ Subnet แบบ Stateless\nตั้งได้ทั้ง Allow/Deny เรียงตามเลขลำดับกฎ',
    analogyTh:
      'เหมือนด่านตรวจปากซอย เช็กบัตรทั้งเข้า-ออก\nและขึ้นบัญชีดำ (Deny) ห้ามคนบางกลุ่มเข้าได้',
    moduleId: 'module-05',
    sectionRef: 'Section 5.4',
  },
];

export const GLOSSARY_MAP: Record<string, GlossaryEntry> = Object.fromEntries(
  GLOSSARY_ENTRIES.map((entry) => [entry.id, entry])
);
