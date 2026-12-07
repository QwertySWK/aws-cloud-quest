import type { StageDefinition } from '../../components/LessonRunner';
import { Stage1AwsRegions } from './stages/Stage1AwsRegions';
import { Stage2AvailabilityZones } from './stages/Stage2AvailabilityZones';
import { Stage3EdgeLocations } from './stages/Stage3EdgeLocations';
import { Stage4ServiceCategories } from './stages/Stage4ServiceCategories';

export const MODULE_3_STAGES: StageDefinition[] = [
  {
    id: 'm3-stage-1',
    sectionRef: 'Section 3.1',
    titleTh: 'AWS Regions และ 4 ปัจจัยการเลือก',
    subtitleTh: 'สำรวจแผนที่โลกและเทียบ Latency, Compliance, Services และราคา',
    xpReward: 45,
    Component: Stage1AwsRegions,
  },
  {
    id: 'm3-stage-2',
    sectionRef: 'Section 3.1',
    titleTh: 'Availability Zones & Multi-AZ',
    subtitleTh: 'จำลองไฟดับใน Data Center เพื่อดูว่า Multi-AZ ช่วยไม่ให้เว็บล่มยังไง',
    xpReward: 50,
    Component: Stage2AvailabilityZones,
  },
  {
    id: 'm3-stage-3',
    sectionRef: 'Section 3.1',
    titleTh: 'Edge Locations & CloudFront',
    subtitleTh: 'เทียบความเร็วการโหลดไฟล์จาก Origin ไกลๆ กับ Edge Location ใกล้ตัว',
    xpReward: 45,
    Component: Stage3EdgeLocations,
  },
  {
    id: 'm3-stage-4',
    sectionRef: 'Section 3.2',
    titleTh: '6 กลุ่มบริการหลักของ AWS',
    subtitleTh: 'ภาพรวม Compute, Storage, Database, Networking, Security และ Management',
    xpReward: 45,
    Component: Stage4ServiceCategories,
  },
];
