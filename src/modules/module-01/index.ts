import type { StageDefinition } from '../../components/LessonRunner';
import { Stage1CloudIntro } from './stages/Stage1CloudIntro';
import { Stage2ServiceModels } from './stages/Stage2ServiceModels';
import { Stage3DeploymentModels } from './stages/Stage3DeploymentModels';
import { Stage4SixAdvantages } from './stages/Stage4SixAdvantages';
import { Stage5IntroToAws } from './stages/Stage5IntroToAws';
import { Stage6AwsCaf } from './stages/Stage6AwsCaf';

export const MODULE_1_STAGES: StageDefinition[] = [
  {
    id: 'm1-stage-1',
    sectionRef: 'Section 1.1',
    titleTh: 'Cloud Computing คืออะไร?',
    subtitleTh: 'เปรียบเทียบห้องเซิร์ฟเวอร์แบบเก่ากับ Infrastructure as Software',
    xpReward: 40,
    Component: Stage1CloudIntro,
  },
  {
    id: 'm1-stage-2',
    sectionRef: 'Section 1.1',
    titleTh: 'IaaS · PaaS · SaaS ต่างกันตรงไหน?',
    subtitleTh: 'ลองสลับโหมดใน Stack Builder เพื่อดูว่าชั้นไหนที่คุณดูแล vs AWS ดูแล',
    xpReward: 45,
    Component: Stage2ServiceModels,
  },
  {
    id: 'm1-stage-3',
    sectionRef: 'Section 1.1',
    titleTh: 'Deployment Models ทั้ง 3 แบบ',
    subtitleTh: 'Cloud-based, On-Premises และ Hybrid เลือกใช้แบบไหนในสถานการณ์จริง',
    xpReward: 45,
    Component: Stage3DeploymentModels,
  },
  {
    id: 'm1-stage-4',
    sectionRef: 'Section 1.2',
    titleTh: '6 ข้อดีของ Cloud และ Flash Sale Simulator',
    subtitleTh: 'ลองปรับ Traffic ดูกราฟเทียบ CapEx คงที่ กับ AWS Elasticity',
    xpReward: 50,
    Component: Stage4SixAdvantages,
  },
  {
    id: 'm1-stage-5',
    sectionRef: 'Section 1.3',
    titleTh: 'รู้จัก AWS และ 3 ช่องทางสั่งงาน',
    subtitleTh: 'กลุ่มบริการหลักของ AWS และเทียบ Console, CLI, SDK',
    xpReward: 45,
    Component: Stage5IntroToAws,
  },
  {
    id: 'm1-stage-6',
    sectionRef: 'Section 1.4',
    titleTh: 'AWS Cloud Adoption Framework',
    subtitleTh: 'สำรวจวงล้อ 6 มุมมองในการพาองค์กรขึ้น Cloud ทั้งฝั่ง Business และ Technical',
    xpReward: 50,
    Component: Stage6AwsCaf,
  },
];
