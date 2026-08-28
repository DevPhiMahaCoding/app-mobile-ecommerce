export interface AnnouncementRule {
  id: number;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  highlightText: string;
  badge: string;
  badgeColor: string;
  iconName: string;
  speechBubbleText: string;
  detailedNotice: string[];
  actionLabel?: string;
  actionType?: 'check_courses' | 'try_essay' | 'view_downloads' | 'open_line';
}

export interface CourseMaterial {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'slides' | 'sheet';
  size: string;
  downloadExpiry: string;
  downloadUrl?: string;
  downloaded: boolean;
}

export interface CourseBox {
  id: string;
  code: string;
  name: string;
  instructor: string;
  credits: number;
  status: 'open' | 'pending' | 'action_required';
  boxOpenedDate: string;
  totalModules: number;
  completedModules: number;
  materials: CourseMaterial[];
  hasEssay: boolean;
  essayTitle?: string;
  essayDeadline?: string;
  quizAttempts: {
    max: number;
    used: number;
    timeLimitMinutes: number;
  };
}

export interface ChecklistItem {
  id: string;
  title: string;
  desc: string;
  category: 'critical' | 'learning' | 'download';
  completed: boolean;
  ruleRef: number;
}

export interface SupportTicket {
  id: string;
  studentId: string;
  studentName: string;
  courseCode: string;
  issueType: 'missing_course' | 'login_issue' | 'quiz_issue' | 'material_download' | 'other';
  details: string;
  createdAt: string;
  status: 'pending' | 'resolved';
}
