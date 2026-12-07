import type { StageDefinition } from '../../components/LessonRunner';
import { Stage1PricingFundamentals } from './stages/Stage1PricingFundamentals';
import { Stage2TcoCalculator } from './stages/Stage2TcoCalculator';
import { Stage3AwsOrganizations } from './stages/Stage3AwsOrganizations';
import { Stage4BillingTools } from './stages/Stage4BillingTools';
import { Stage5SupportPlans } from './stages/Stage5SupportPlans';

export const MODULE_2_STAGES: StageDefinition[] = [
  {
    id: 'm2-stage-1',
    sectionRef: 'Section 2.1',
    titleTh: 'หลักการคิดราคาและ 3 Cost Drivers',
    subtitleTh: 'รู้จัก Compute, Storage, Data Transfer และส่วนลด Volume Discount',
    xpReward: 45,
    Component: Stage1PricingFundamentals,
  },
  {
    id: 'm2-stage-2',
    sectionRef: 'Section 2.2',
    titleTh: 'Total Cost of Ownership',
    subtitleTh: 'เปิดดูต้นทุนแฝงของ On-Premises เทียบกับ AWS Cloud ตลอด 3 ปี',
    xpReward: 45,
    Component: Stage2TcoCalculator,
  },
  {
    id: 'm2-stage-3',
    sectionRef: 'Section 2.3',
    titleTh: 'AWS Organizations & Consolidated Billing',
    subtitleTh: 'บริหารหลายบัญชีในองค์กร รวมบิลรับส่วนลด และคุมสิทธิ์ด้วย SCP',
    xpReward: 50,
    Component: Stage3AwsOrganizations,
  },
  {
    id: 'm2-stage-4',
    sectionRef: 'Section 2.4',
    titleTh: 'เครื่องมือคุมงบและติดตามค่าใช้จ่าย',
    subtitleTh: 'เลือกใช้ Pricing Calculator, Cost Explorer, Budgets และ CUR ให้ถูกงาน',
    xpReward: 50,
    Component: Stage4BillingTools,
  },
  {
    id: 'm2-stage-5',
    sectionRef: 'Section 2.5',
    titleTh: 'AWS Support Plans ทั้ง 4 ระดับ',
    subtitleTh: 'เทียบ Basic, Developer, Business และ Enterprise พร้อมรู้จัก TAM',
    xpReward: 45,
    Component: Stage5SupportPlans,
  },
];
