import type { StageDefinition } from '../../types/course';
import { Stage1NetworkingBasics } from './stages/Stage1NetworkingBasics';
import { Stage2AmazonVpc } from './stages/Stage2AmazonVpc';
import { Stage3VpcNetworking } from './stages/Stage3VpcNetworking';
import { Stage4VpcSecurity } from './stages/Stage4VpcSecurity';
import { Stage5Route53 } from './stages/Stage5Route53';
import { Stage6CloudFront } from './stages/Stage6CloudFront';
import { Stage7VpcLab } from './stages/Stage7VpcLab';

export const MODULE_5_STAGES: StageDefinition[] = [
  {
    id: 'm5-stage-1',
    sectionRef: 'Section 5.1',
    titleTh: 'พื้นฐาน Network และ CIDR Block',
    subtitleTh: 'คำนวณช่วง IPv4 และเข้าใจ 5 IP ที่ AWS จองไว้ในทุก Subnet',
    xpReward: 40,
    Component: Stage1NetworkingBasics,
  },
  {
    id: 'm5-stage-2',
    sectionRef: 'Section 5.2',
    titleTh: 'สร้างเครือข่ายส่วนตัวด้วย Amazon VPC',
    subtitleTh: 'แยก Public / Private Subnets และคุมทางออกด้วย IGW & NAT Gateway',
    xpReward: 45,
    Component: Stage2AmazonVpc,
  },
  {
    id: 'm5-stage-3',
    sectionRef: 'Section 5.3',
    titleTh: 'การเชื่อมต่อ VPC และองค์กรเข้า AWS',
    subtitleTh: 'เลือกใช้ VPC Peering, Transit Gateway, VPN และ Direct Connect ให้ถูกงาน',
    xpReward: 45,
    Component: Stage3VpcNetworking,
  },
  {
    id: 'm5-stage-4',
    sectionRef: 'Section 5.4',
    titleTh: 'เกราะป้องกัน VPC: Security Groups vs NACLs',
    subtitleTh: 'เปรียบเทียบ Firewall แบบ Stateful ระดับเครื่อง กับ Stateless ระดับ Subnet',
    xpReward: 45,
    Component: Stage4VpcSecurity,
  },
  {
    id: 'm5-stage-5',
    sectionRef: 'Section 5.5',
    titleTh: 'ระบบ DNS อัจฉริยะด้วย Amazon Route 53',
    subtitleTh: 'แปลงโดเมนและเลือก Routing Policy แบบ Simple, Latency, Failover และ Weighted',
    xpReward: 40,
    Component: Stage5Route53,
  },
  {
    id: 'm5-stage-6',
    sectionRef: 'Section 5.6',
    titleTh: 'เร่งความเร็วเว็บทั่วโลกด้วย Amazon CloudFront',
    subtitleTh: 'เข้าใจการทำงานของ Cache Miss / Cache Hit ผ่าน Edge Locations และ TTL',
    xpReward: 45,
    Component: Stage6CloudFront,
  },
  {
    id: 'm5-stage-7',
    sectionRef: 'Lab 2',
    titleTh: 'Mini-Boss: สร้าง VPC และเปิด Web Server',
    subtitleTh: 'จำลองหน้า AWS VPC Console ตั้งค่า IGW, Route Table และ Web-SG เหมือน Lab จริง',
    xpReward: 60,
    isMiniBoss: true,
    Component: Stage7VpcLab,
  },
];
