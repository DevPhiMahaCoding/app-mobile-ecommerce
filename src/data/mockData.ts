import { AnnouncementRule, CourseBox, ChecklistItem } from '../types';

export const ANNOUNCEMENT_META = {
  title: 'ประกาศถึง นักศึกษาออนไลน์ทุกคน',
  term: 'ปีการศึกษา 1/2569 บล็อก 2 (1/692)',
  mainHeading: 'ขณะนี้ระบบได้เปิดกล่องเรียน ให้นักศึกษาเข้าตรวจสอบแล้ว',
  subHeading: 'อาจารย์แจ้งให้ทราบโดยทั่วกันดังนี้',
  startDate: '10 สิงหาคม 2569',
  endDate: '9 ตุลาคม 2569',
  rawStartDate: '2026-08-10',
  rawEndDate: '2026-10-09',
  dateDisclaimer: '(หรือแล้วแต่ระยะเวลาและเงื่อนไขที่กำหนดให้)',
  footerNotice: 'นักศึกษาทุกคนต้องปฏิบัติตามอย่างเคร่งครัด เพื่อประโยชน์ของตัวนักศึกษาเอง ขอความร่วมมือทุกคน !',
  supportChannel: 'Line OA Krirk Online',
  lineId: '@krirkonline'
};

export const ANNOUNCEMENT_RULES: AnnouncementRule[] = [
  {
    id: 1,
    number: 1,
    title: 'ตรวจสอบกล่องเรียนใน 2 สัปดาห์แรก',
    subtitle: 'ภายใน 2 สัปดาห์แรกของการเปิดเทอม',
    highlightText: 'ให้นักศึกษาตรวจสอบกล่องเรียน',
    description: 'หากไม่พบรายวิชาที่ลงทะเบียน จะต้องแจ้งอาจารย์ผ่านช่องทาง Line OA Krirk Online ทันที !',
    speechBubbleText: 'อย่าลืม เช็กน้าา 💖',
    badge: 'เร่งด่วนสัปดาห์ 1-2',
    badgeColor: 'bg-emerald-500 text-white',
    iconName: 'Search',
    detailedNotice: [
      'ตรวจสอบรหัสวิชาและกลุ่มเรียนให้ตรงกับใบลงทะเบียนเทอม 1/2569 บล็อก 2',
      'หากครบ 2 สัปดาห์แล้วเพิ่งแจ้ง อาจมีผลต่อสิทธิ์การส่งงานและการเช็กชื่อเข้าเรียน',
      'แจ้งแอดมินโดยระบุ: รหัสนักศึกษา, ชื่อ-สกุล, รหัสวิชาที่ตกหล่น'
    ],
    actionLabel: 'ตรวจเช็กรายวิชาของฉัน',
    actionType: 'check_courses'
  },
  {
    id: 2,
    number: 2,
    title: 'อ่านเงื่อนไขก่อนเริ่มกิจกรรม/แบบฝึกหัด',
    subtitle: 'สำคัญมาก! ก่อนเริ่มทำกิจกรรมใดๆ',
    highlightText: 'ให้อ่านเงื่อนไขและคำชี้แจงอย่างละเอียด',
    description: 'เพราะแบบฝึกหัดมีการจำกัดเวลา และ จำนวนครั้งในการเข้าทำ',
    speechBubbleText: 'อ่านคำชี้แจง ก่อนเริ่มนะคะ ✨',
    badge: 'สำคัญมาก',
    badgeColor: 'bg-rose-500 text-white',
    iconName: 'ClipboardCheck',
    detailedNotice: [
      'แบบทดสอบทุกชุดมีเวลานับถอยหลังทันทีที่กด "เริ่มทำ"',
      'ระบบบันทึกคะแนนตามเกณฑ์ครั้งที่ดีที่สุดหรือครั้งล่าสุดตามที่อาจารย์ผู้สอนกำหนด',
      'ตรวจเช็กสัญญาณอินเทอร์เน็ตให้เสถียรก่อนเริ่มกดทำแบบฝึกหัด'
    ],
    actionLabel: 'ดูรายการแบบฝึกหัด',
    actionType: 'try_essay'
  },
  {
    id: 3,
    number: 3,
    title: 'ข้อสอบ Essay ห้าม Copy & Paste',
    subtitle: 'ระบบพิมพ์ตอบข้อเขียนออนไลน์',
    highlightText: 'ในระบบจะไม่ไม่อนุญาตให้ คัดลอกและวางข้อความได้ !',
    description: 'แบบฝึกหัดที่มีกล่อง Essay ที่ต้องพิมพ์ตอบ ในระบบจะไม่ไม่อนุญาตให้ คัดลอกและวางข้อความได้ !',
    speechBubbleText: 'พิมพ์ตอบเอง เท่านั้นนะคะ 💬',
    badge: 'ระบบล็อก Paste',
    badgeColor: 'bg-sky-500 text-white',
    iconName: 'Laptop',
    detailedNotice: [
      'กล่องข้อความพิมพ์ตอบ Essay ปิดกั้นการกด Ctrl+V, Command+V และเมนูคลิกขวาวางข้อความ',
      'นักศึกษาต้องเรียบเรียงและพิมพ์ข้อความด้วยตนเองเพื่อประเมินความรู้จริง',
      'สามารถทดลองพิมพ์ในห้องทดสอบจำลอง (Simulator) ในแอปนี้ได้ทันที'
    ],
    actionLabel: 'ทดสอบกล่อง Essay Simulator',
    actionType: 'try_essay'
  },
  {
    id: 4,
    number: 4,
    title: 'ดาวน์โหลดเนื้อหาภายในช่วงเวลาเรียนเท่านั้น',
    subtitle: 'กำหนดสิทธิ์การดาวน์โหลดสื่อการเรียนการสอน',
    highlightText: 'อนุญาตให้นักศึกษา Download เนื้อหาการเรียน',
    description: 'ภายในช่วงเวลาเรียนเท่านั้น ! (10 ส.ค. ถึง 9 ต.ค. 2569)',
    speechBubbleText: 'จัดเวลาให้ดี นะคะ 💛',
    badge: 'มีกำหนดหมดอายุ',
    badgeColor: 'bg-amber-500 text-white',
    iconName: 'CloudDownload',
    detailedNotice: [
      'เอกสารสไลด์, เอกสารประกอบการสอน และไฟล์แบบฝึกหัดสามารถดาวน์โหลดเก็บไว้ได้',
      'เมื่อสิ้นสุดบล็อก 2 (หลัง 9 ต.ค. 2569) ลิงก์ดาวน์โหลดจะปิดตามระเบียบมหาวิทยาลัย',
      'แนะนำให้ดาวน์โหลดเก็บไว้ในคลังไฟล์เครื่องของตนเองตั้งแต่เนิ่นๆ'
    ],
    actionLabel: 'คลังดาวน์โหลดเอกสาร',
    actionType: 'view_downloads'
  }
];

export const INITIAL_COURSES: CourseBox[] = [
  {
    id: 'c1',
    code: 'GEN1101',
    name: 'ทักษะการสื่อสารภาษาไทยร่วมสมัย',
    instructor: 'ผศ.ดร. นันทนา ใจดี',
    credits: 3,
    status: 'open',
    boxOpenedDate: '10 ส.ค. 2569',
    totalModules: 8,
    completedModules: 3,
    hasEssay: true,
    essayTitle: 'การวิเคราะห์การสื่อสารเชิงสร้างสรรค์ในยุคดิจิทัล (ห้ามคัดลอก/วาง)',
    essayDeadline: '25 ก.ย. 2569',
    quizAttempts: {
      max: 2,
      used: 1,
      timeLimitMinutes: 45
    },
    materials: [
      { id: 'm1', title: 'บทที่ 1: การฟังและการจับประเด็นสำคัญ.pdf', type: 'pdf', size: '4.2 MB', downloadExpiry: '9 ต.ค. 2569', downloaded: true },
      { id: 'm2', title: 'บทที่ 2: ศิลปะการโน้มน้าวใจและการเขียนรายงาน.pdf', type: 'pdf', size: '6.8 MB', downloadExpiry: '9 ต.ค. 2569', downloaded: false },
      { id: 'm3', title: 'สไลด์บรรยายสัปดาห์ 1-3.pdf', type: 'slides', size: '12.4 MB', downloadExpiry: '9 ต.ค. 2569', downloaded: true }
    ]
  },
  {
    id: 'c2',
    code: 'MGT2204',
    name: 'การจัดการเชิงกลยุทธ์และนวัตกรรมธุรกิจ',
    instructor: 'รศ. สมชาย วรรณพงศ์',
    credits: 3,
    status: 'open',
    boxOpenedDate: '10 ส.ค. 2569',
    totalModules: 10,
    completedModules: 4,
    hasEssay: true,
    essayTitle: 'กรณีศึกษาการปรับตัวธุรกิจในยุค AI Disruptive',
    essayDeadline: '30 ก.ย. 2569',
    quizAttempts: {
      max: 3,
      used: 0,
      timeLimitMinutes: 60
    },
    materials: [
      { id: 'm4', title: 'Module 1-4: Strategic Frameworks.pdf', type: 'pdf', size: '8.5 MB', downloadExpiry: '9 ต.ค. 2569', downloaded: false },
      { id: 'm5', title: 'แบบฝึกหัดกรณีศึกษาบทที่ 3.pdf', type: 'sheet', size: '1.8 MB', downloadExpiry: '9 ต.ค. 2569', downloaded: false }
    ]
  },
  {
    id: 'c3',
    code: 'CIS3105',
    name: 'ระบบสารสนเทศและการวิเคราะห์ข้อมูล',
    instructor: 'อาจารย์ ธีรภัทร เอกวิทยา',
    credits: 3,
    status: 'open',
    boxOpenedDate: '10 ส.ค. 2569',
    totalModules: 6,
    completedModules: 2,
    hasEssay: false,
    quizAttempts: {
      max: 2,
      used: 2,
      timeLimitMinutes: 30
    },
    materials: [
      { id: 'm6', title: 'Data Analytics Basics & SQL CheatSheet.pdf', type: 'pdf', size: '5.1 MB', downloadExpiry: '9 ต.ค. 2569', downloaded: true },
      { id: 'm7', title: 'วิดีโอบรรยายปฏิบัติการสัปดาห์ที่ 2.mp4', type: 'video', size: '48.0 MB', downloadExpiry: '9 ต.ค. 2569', downloaded: false }
    ]
  }
];

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-1',
    title: 'ตรวจสอบกล่องเรียนครบทุกวิชาที่ลงทะเบียน',
    desc: 'เช็กว่ามีวิชาครบตามแผนการเรียน 1/2569 บล็อก 2 (ภายใน 2 สัปดาห์แรก)',
    category: 'critical',
    completed: true,
    ruleRef: 1
  },
  {
    id: 'chk-2',
    title: 'แอด Line OA Krirk Online ไว้สำหรับติดต่อ',
    desc: 'สแกน QR Code หรือเพิ่มเพื่อน @krirkonline เผื่อแจ้งปัญหาฉุกเฉิน',
    category: 'critical',
    completed: true,
    ruleRef: 1
  },
  {
    id: 'chk-3',
    title: 'รับทราบกฎการทำแบบฝึกหัด (จำกัดเวลา & จำนวนครั้ง)',
    desc: 'อ่านคำชี้แจงก่อนกดเริ่มทำทุกครั้งและเตรียมสัญญาณเน็ตให้พร้อม',
    category: 'learning',
    completed: false,
    ruleRef: 2
  },
  {
    id: 'chk-4',
    title: 'รับทราบข้อกำหนดกล่อง Essay ห้าม Copy & Paste',
    desc: 'เข้าใจว่าระบบไม่อนุญาตให้วางข้อความ และต้องพิมพ์คำตอบเอง',
    category: 'learning',
    completed: false,
    ruleRef: 3
  },
  {
    id: 'chk-5',
    title: 'ดาวน์โหลดไฟล์เอกสารการเรียนเก็บไว้ก่อนหมดเวลา',
    desc: 'ดาวน์โหลดสไลด์และเอกสารทั้งหมดก่อนระบบปิดวันที่ 9 ตุลาคม 2569',
    category: 'download',
    completed: false,
    ruleRef: 4
  }
];
