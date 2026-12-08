import type { StageDefinition } from '../../types/course';
import { Stage1SharedResponsibility } from './stages/Stage1SharedResponsibility';
import { Stage2AwsIam } from './stages/Stage2AwsIam';
import { Stage3SecuringNewAccount } from './stages/Stage3SecuringNewAccount';
import { Stage4SecuringAccounts } from './stages/Stage4SecuringAccounts';
import { Stage5SecuringData } from './stages/Stage5SecuringData';
import { Stage6Compliance } from './stages/Stage6Compliance';
import { Stage7IamLab } from './stages/Stage7IamLab';

export const MODULE_4_STAGES: StageDefinition[] = [
  {
    id: 'm4-stage-1',
    sectionRef: 'Section 4.1',
    titleTh: 'AWS Shared Responsibility Model',
    subtitleTh: 'แบ่งหน้าที่ความปลอดภัยระหว่าง AWS กับลูกค้าให้ชัดเจน',
    xpReward: 45,
    Component: Stage1SharedResponsibility,
  },
  {
    id: 'm4-stage-2',
    sectionRef: 'Section 4.2',
    titleTh: 'AWS IAM: Users, Groups, Roles & Policies',
    subtitleTh: 'จัดการสิทธิ์การเข้าถึงตามหลัก Least Privilege และรู้จัก IAM Role',
    xpReward: 50,
    Component: Stage2AwsIam,
  },
  {
    id: 'm4-stage-3',
    sectionRef: 'Section 4.3',
    titleTh: 'ล็อกความปลอดภัยบัญชี AWS ใหม่',
    subtitleTh: 'เช็กลิสต์สำคัญตั้งแต่วันแรก: MFA, เลิกใช้ Root User และเปิด CloudTrail',
    xpReward: 45,
    Component: Stage3SecuringNewAccount,
  },
  {
    id: 'm4-stage-4',
    sectionRef: 'Section 4.4',
    titleTh: 'เกราะป้องกันบัญชี: CloudTrail, Shield & WAF',
    subtitleTh: 'เลือกใช้เครื่องมือตรวจสอบและป้องกัน DDoS กับการโจมตีเว็บให้ถูกงาน',
    xpReward: 50,
    Component: Stage4SecuringAccounts,
  },
  {
    id: 'm4-stage-5',
    sectionRef: 'Section 4.5',
    titleTh: 'การเข้ารหัสข้อมูลบน AWS',
    subtitleTh: 'จำลอง Encryption in Transit (TLS) และ Encryption at Rest (AWS KMS)',
    xpReward: 45,
    Component: Stage5SecuringData,
  },
  {
    id: 'm4-stage-6',
    sectionRef: 'Section 4.6',
    titleTh: 'AWS Compliance & AWS Artifact',
    subtitleTh: 'ดาวน์โหลดใบรับรองมาตรฐาน ISO, SOC, PCI-DSS และติดตามค่าตั้งค่าด้วย Config',
    xpReward: 45,
    Component: Stage6Compliance,
  },
  {
    id: 'm4-stage-7',
    sectionRef: 'Mini-Boss · Lab 4.1',
    titleTh: 'Mini-Boss · IAM Gatekeeper',
    subtitleTh: 'ปราบผู้เฝ้าประตู IAM ด้วยการลงมือตั้งค่า Groups, Policies และทดสอบ Login จริง',
    xpReward: 60,
    isMiniBoss: true,
    Component: Stage7IamLab,
  },
];
