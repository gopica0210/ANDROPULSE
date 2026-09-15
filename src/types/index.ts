export type UserRole = 
  | 'President' 
  | 'Vice President' 
  | 'Chief' 
  | 'Lead' 
  | 'Co-Lead' 
  | 'Member';

export type DomainId = 'tech' | 'web-dev' | 'design' | 'pr' | 'media' | 'rnd';

export interface User {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  domainId?: DomainId;
  memberId?: string;
  avatarUrl?: string;
  active: boolean;
  createdAt: string;
}

export type Archetype = 
  | 'Core Member'
  | 'Builder'
  | 'Learner'
  | 'Contributor'
  | 'Mentor'
  | 'Emerging'
  | 'At Risk'
  | 'Silent Contributor';

export interface Member {
  memberId: string;
  name: string;
  email: string;
  domainId: DomainId;
  domain: string;
  role: 'Chief' | 'Lead' | 'Co-Lead' | 'Member';
  joinDate: string;
  attendanceRate: number;
  taskCompletionRate: number;
  projectParticipationRate: number;
  workshopParticipationRate: number;
  contributionCount: number;
  engagementScore: number;
  archetype: Archetype;
  primaryProjectId: string;
  primaryProject: string;
  avatarUrl?: string;
  active: boolean;
  trend?: 'Increasing' | 'Stable' | 'Declining';
}

export interface Domain {
  id: DomainId;
  name: string;
  description: string;
  meetingDay: string;
  meetingTime: string;
  meetingMode: 'Online' | 'Offline' | 'Hybrid';
  focus: string;
  color: string;
  icon: string;
  active: boolean;
}

export interface DomainRule {
  ruleId: string;
  domainId: DomainId;
  domain: string;
  ruleNumber: number;
  rule: string;
  metric: string;
  threshold: number;
  weight: number;
  enabled?: boolean;
}

export interface DomainSummaryBenchmark {
  domain: string;
  domainId: DomainId;
  members: number;
  avgAttendance: number;
  avgTaskCompletion: number;
  avgProjectParticipation: number;
  avgWorkshopParticipation: number;
  totalContributions: number;
  avgEngagementScore: number;
}

export type SessionType = 
  | 'Domain Online Meeting'
  | 'Wednesday Club Hour'
  | 'Workshop'
  | 'Project Session';

export interface Session {
  sessionId: string;
  domainId: DomainId | 'all';
  domain: string;
  sessionType: SessionType;
  date: string;
  time: string;
  topic: string;
  attendanceRate: number;
  responsibleLeaderId?: string;
  description?: string;
  resourceIds?: string[];
  taskIds?: string[];
  projectId?: string;
}

export interface AttendanceRecord {
  attendanceId: string;
  sessionId: string;
  memberId: string;
  domain: string;
  domainId: DomainId;
  date: string;
  present: boolean;
  sessionType: SessionType;
  markedBy?: string;
  markedAt?: string;
}

export type TaskStatus = 'Not Started' | 'In Progress' | 'Submitted' | 'Under Review' | 'Completed' | 'Overdue';

export interface Task {
  taskId: string;
  memberId: string;
  domain: string;
  domainId: DomainId;
  week: number;
  title: string;
  dueDate: string;
  submitted: boolean;
  reviewed: boolean;
  score: number;
  status: TaskStatus;
  description?: string;
  submissionUrl?: string;
  feedback?: string;
  reviewedBy?: string;
}

export interface Project {
  projectId: string;
  name: string;
  domainId: DomainId;
  domain: string;
  status: 'Planning' | 'Active' | 'Completed' | 'On Hold';
  startDate: string;
  members: string[]; // Member IDs
  milestonesCompleted: number;
  totalMilestones: number;
  health: number;
  description: string;
}

export interface Contribution {
  contributionId: string;
  memberId: string;
  domain: string;
  domainId: DomainId;
  date: string;
  type: string;
  description: string;
  impactScore: number;
  verified: boolean;
  projectId?: string;
  verifiedBy?: string;
}

export interface LeetCodeRecord {
  id: string;
  memberId: string;
  week: number;
  problemName: string;
  problemUrl: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  status: 'Accepted' | 'Attempted';
  accepted: boolean;
  submittedAt: string;
  reviewed: boolean;
}

export interface Resource {
  resourceId: string;
  title: string;
  type: 'Slides' | 'Recording' | 'Cheat Sheet' | 'Document' | 'Figma File' | 'Link';
  domainId: DomainId | 'all';
  domain: string;
  sessionId?: string;
  url: string;
  size?: string;
  uploadedBy?: string;
  createdAt: string;
}

export type AlertSeverity = 'Info' | 'Positive' | 'Low' | 'Moderate' | 'High' | 'Critical';
export type AlertStatus = 'New' | 'Reviewed' | 'Actioned' | 'Dismissed' | 'Suppressed';

export interface Alert {
  alertId: string;
  type: string;
  title: string;
  severity: AlertSeverity;
  status: AlertStatus;
  entityType: 'member' | 'domain' | 'club';
  entityId: string;
  entityName: string;
  domainId?: DomainId;
  currentValue: number | string;
  previousValue: number | string;
  changePercent: number;
  trigger: string;
  whyExplanation: string;
  pulseGuardStatus: 'Validated' | 'Suppressed' | 'Downgraded';
  pulseGuardReason: string;
  confidence: number;
  recommendedAction: string;
  actionId?: string;
  createdAt: string;
}

export interface PulseGuardCheck {
  name: string;
  passed: boolean;
  details: string;
}

export interface PulseGuardEvaluation {
  evaluationId: string;
  alertId: string;
  entityName: string;
  entityType: string;
  initialSignal: string;
  checks: {
    significance: PulseGuardCheck;
    history: PulseGuardCheck;
    context: PulseGuardCheck;
    domainRules: PulseGuardCheck;
  };
  finalDecision: 'Validated' | 'Suppressed' | 'Downgraded';
  reason: string;
  resolvedClassification?: Archetype;
  confidenceScore: number;
  timestamp: string;
}

export interface WhyFactor {
  factor: string;
  deltaPercent: number;
  impactWeight: number;
  direction: 'up' | 'down' | 'neutral';
  explanation: string;
}

export interface WhyAnalysis {
  title: string;
  entityName: string;
  overallDeltaPercent: number;
  factors: WhyFactor[];
  summaryExplanation: string;
}

export type RiskDirection = 'Increasing' | 'Stable' | 'Declining';
export type RiskLevel = 'Low' | 'Moderate' | 'High';

export interface PredictiveRisk {
  entityId: string;
  entityName: string;
  direction: RiskDirection;
  riskLevel: RiskLevel;
  confidencePercent: number;
  signals: string[];
  pulseGuardValidated: boolean;
  recommendedIntervention: string;
}

export interface Recommendation {
  id: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  targetType: 'member' | 'domain' | 'club';
  targetId: string;
  targetName: string;
  domainId?: DomainId;
  title: string;
  issue: string;
  recommendation: string;
  reason: string;
  actionTaken?: boolean;
  createdAt: string;
}

export interface EngagementFingerprint {
  memberId: string;
  attendance: number;
  taskCompletion: number;
  projectParticipation: number;
  workshopParticipation: number;
  contributions: number;
  compositeScore: number;
}

export interface MemberJourneyStep {
  stage: 'JOINED' | 'ATTENDED' | 'WORKSHOPS' | 'COMPLETED_TASKS' | 'JOINED_PROJECT' | 'CONTRIBUTED' | 'MENTORED' | 'CURRENT';
  title: string;
  description: string;
  completed: boolean;
  current?: boolean;
  date?: string;
  badge?: string;
}

export interface EngagementWeights {
  attendance: number;
  taskCompletion: number;
  projectParticipation: number;
  workshopParticipation: number;
  contributions: number;
}

export interface SettingsConfig {
  genericWeights: EngagementWeights;
  domainWeights: Record<DomainId, Partial<EngagementWeights>>;
  atRiskThreshold: number;
  silentContributorAttendanceMax: number;
  silentContributorContributionMin: number;
  newMemberOnboardingWorkshopMin: number;
  newMemberOnboardingProjectMax: number;
}

export interface AuditLog {
  logId: string;
  actorUid: string;
  actorName: string;
  actorRole: string;
  action: string;
  entityType: string;
  entityId: string;
  timestamp: string;
  details: string;
}
