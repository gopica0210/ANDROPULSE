import { 
  Member, 
  DomainSummaryBenchmark, 
  EngagementFingerprint, 
  Archetype, 
  SettingsConfig,
  DomainId
} from '../types';

export const defaultSettings: SettingsConfig = {
  genericWeights: {
    attendance: 0.25,
    taskCompletion: 0.25,
    projectParticipation: 0.20,
    workshopParticipation: 0.15,
    contributions: 0.15
  },
  domainWeights: {
    'tech': {
      attendance: 0.20,
      taskCompletion: 0.25,
      projectParticipation: 0.30,
      workshopParticipation: 0.10,
      contributions: 0.15
    },
    'web-dev': {
      attendance: 0.20,
      taskCompletion: 0.25,
      projectParticipation: 0.30,
      workshopParticipation: 0.10,
      contributions: 0.15
    },
    'design': {
      attendance: 0.25,
      taskCompletion: 0.25,
      projectParticipation: 0.20,
      workshopParticipation: 0.15,
      contributions: 0.15
    },
    'pr': {
      attendance: 0.20,
      taskCompletion: 0.25,
      projectParticipation: 0.20,
      workshopParticipation: 0.10,
      contributions: 0.25
    },
    'media': {
      attendance: 0.20,
      taskCompletion: 0.30,
      projectParticipation: 0.20,
      workshopParticipation: 0.10,
      contributions: 0.20
    },
    'rnd': {
      attendance: 0.20,
      taskCompletion: 0.25,
      projectParticipation: 0.25,
      workshopParticipation: 0.15,
      contributions: 0.15
    }
  },
  atRiskThreshold: 60,
  silentContributorAttendanceMax: 65,
  silentContributorContributionMin: 8,
  newMemberOnboardingWorkshopMin: 75,
  newMemberOnboardingProjectMax: 40
};

// Normalize contributions (e.g. 0 to 15 contributions -> 0 to 100)
export function normalizeContributions(count: number): number {
  return Math.min(100, Math.round((count / 14) * 100));
}

// Calculate Member Engagement Score dynamically
export function calculateMemberEngagement(
  member: Member, 
  settings: SettingsConfig = defaultSettings
): number {
  const domainId = member.domainId;
  const weights = settings.domainWeights[domainId] 
    ? { ...settings.genericWeights, ...settings.domainWeights[domainId] }
    : settings.genericWeights;

  const normalizedContr = normalizeContributions(member.contributionCount || 0);

  const score = (
    member.attendanceRate * (weights.attendance || 0.25) +
    member.taskCompletionRate * (weights.taskCompletion || 0.25) +
    member.projectParticipationRate * (weights.projectParticipation || 0.20) +
    member.workshopParticipationRate * (weights.workshopParticipation || 0.15) +
    normalizedContr * (weights.contributions || 0.15)
  );

  return parseFloat(score.toFixed(1));
}

// Classify Member Archetype
export function classifyMemberArchetype(member: Member, settings: SettingsConfig = defaultSettings): Archetype {
  const normContr = normalizeContributions(member.contributionCount || 0);
  
  // Rule 1: Silent Contributor (Low attendance, but high project/contribution activity)
  if (
    member.attendanceRate <= settings.silentContributorAttendanceMax && 
    (member.contributionCount >= settings.silentContributorContributionMin || member.projectParticipationRate >= 70)
  ) {
    return 'Silent Contributor';
  }

  // Rule 2: Core Member (Consistently high across all key pillars)
  if (
    member.attendanceRate >= 90 && 
    member.taskCompletionRate >= 90 && 
    member.projectParticipationRate >= 85
  ) {
    return 'Core Member';
  }

  // Rule 3: Builder (High project and task execution)
  if (
    member.projectParticipationRate >= 75 && 
    member.taskCompletionRate >= 75
  ) {
    return 'Builder';
  }

  // Rule 4: At Risk (Low attendance, low tasks, low projects, no high contributions)
  if (
    member.attendanceRate <= settings.atRiskThreshold && 
    member.taskCompletionRate <= 65 && 
    member.projectParticipationRate <= 50
  ) {
    return 'At Risk';
  }

  // Rule 5: Learner (High workshop and learning engagement)
  if (member.workshopParticipationRate >= 75 && member.projectParticipationRate <= 65) {
    return 'Learner';
  }

  // Rule 6: Emerging (Newer members showing active progress)
  if (member.joinDate >= '2026-04-01' && member.engagementScore >= 65) {
    return 'Emerging';
  }

  // Rule 7: Contributor
  if (member.contributionCount >= 7) {
    return 'Contributor';
  }

  return 'Builder';
}

// Generate Engagement Fingerprint
export function generateEngagementFingerprint(member: Member): EngagementFingerprint {
  return {
    memberId: member.memberId,
    attendance: member.attendanceRate,
    taskCompletion: member.taskCompletionRate,
    projectParticipation: member.projectParticipationRate,
    workshopParticipation: member.workshopParticipationRate,
    contributions: normalizeContributions(member.contributionCount),
    compositeScore: member.engagementScore
  };
}

// Calculate Domain Health
export interface DomainHealthMetrics {
  domainId: DomainId;
  domainName: string;
  healthScore: number;
  previousHealthScore: number;
  deltaPercent: number;
  trend: 'Increasing' | 'Stable' | 'Declining';
  avgAttendance: number;
  avgTaskCompletion: number;
  avgProjectParticipation: number;
  avgWorkshopParticipation: number;
  totalContributions: number;
  memberCount: number;
  activeCount: number;
  atRiskCount: number;
  silentContributorCount: number;
  primaryDrivers: {
    positive: string[];
    negative: string[];
  };
}

export function calculateDomainHealth(
  domainId: DomainId, 
  members: Member[], 
  settings: SettingsConfig = defaultSettings
): DomainHealthMetrics {
  const domainMembers = members.filter(m => m.domainId === domainId);
  const count = domainMembers.length || 1;

  const totalAtt = domainMembers.reduce((acc, m) => acc + m.attendanceRate, 0);
  const totalTask = domainMembers.reduce((acc, m) => acc + m.taskCompletionRate, 0);
  const totalProj = domainMembers.reduce((acc, m) => acc + m.projectParticipationRate, 0);
  const totalWork = domainMembers.reduce((acc, m) => acc + m.workshopParticipationRate, 0);
  const totalContr = domainMembers.reduce((acc, m) => acc + m.contributionCount, 0);
  const totalEngagement = domainMembers.reduce((acc, m) => acc + m.engagementScore, 0);

  const avgAttendance = parseFloat((totalAtt / count).toFixed(1));
  const avgTaskCompletion = parseFloat((totalTask / count).toFixed(1));
  const avgProjectParticipation = parseFloat((totalProj / count).toFixed(1));
  const avgWorkshopParticipation = parseFloat((totalWork / count).toFixed(1));
  const healthScore = parseFloat((totalEngagement / count).toFixed(1));

  // Benchmark comparison for previous period
  const prevMap: Record<DomainId, number> = {
    'tech': 78.4,
    'web-dev': 75.0,
    'design': 76.5,
    'pr': 74.0,
    'media': 76.2,
    'rnd': 73.5
  };
  const previousHealthScore = prevMap[domainId] || healthScore;
  const deltaPercent = parseFloat((((healthScore - previousHealthScore) / previousHealthScore) * 100).toFixed(1));

  const atRiskCount = domainMembers.filter(m => m.archetype === 'At Risk').length;
  const silentContributorCount = domainMembers.filter(m => m.archetype === 'Silent Contributor').length;
  const activeCount = domainMembers.filter(m => m.archetype !== 'At Risk').length;

  const positiveDrivers: string[] = [];
  const negativeDrivers: string[] = [];

  if (avgTaskCompletion >= 75) positiveDrivers.push(`High task submission consistency (${avgTaskCompletion}%)`);
  else negativeDrivers.push(`Task completion lag (${avgTaskCompletion}%)`);

  if (avgProjectParticipation >= 72) positiveDrivers.push(`Active project milestone contribution (${avgProjectParticipation}%)`);
  else negativeDrivers.push(`Project delivery delays (${avgProjectParticipation}%)`);

  if (avgAttendance < 72) negativeDrivers.push(`Domain meeting attendance drop (${avgAttendance}%)`);
  else positiveDrivers.push(`Meeting attendance steady (${avgAttendance}%)`);

  if (totalContr > 140) positiveDrivers.push(`Strong peer mentoring & review contributions (${totalContr})`);

  return {
    domainId,
    domainName: domainMembers[0]?.domain || domainId,
    healthScore,
    previousHealthScore,
    deltaPercent,
    trend: deltaPercent > 1.5 ? 'Increasing' : (deltaPercent < -1.5 ? 'Declining' : 'Stable'),
    avgAttendance,
    avgTaskCompletion,
    avgProjectParticipation,
    avgWorkshopParticipation,
    totalContributions: totalContr,
    memberCount: count,
    activeCount,
    atRiskCount,
    silentContributorCount,
    primaryDrivers: {
      positive: positiveDrivers,
      negative: negativeDrivers
    }
  };
}

// Calculate Club Health Score
export interface ClubHealthMetrics {
  currentScore: number;
  previousScore: number;
  deltaPercent: number;
  trend: 'Increasing' | 'Stable' | 'Declining';
  totalMembers: number;
  activeMembers: number;
  atRiskMembers: number;
  silentContributors: number;
  coreMembers: number;
  builders: number;
  learners: number;
  avgAttendance: number;
  avgTaskCompletion: number;
  avgProjectParticipation: number;
  avgWorkshopParticipation: number;
  totalContributions: number;
  domainHealths: DomainHealthMetrics[];
  archetypeBreakdown: Record<Archetype, number>;
}

export function calculateClubHealth(members: Member[], settings: SettingsConfig = defaultSettings): ClubHealthMetrics {
  const totalMembers = members.length || 120;
  
  const domainIds: DomainId[] = ['tech', 'web-dev', 'design', 'pr', 'media', 'rnd'];
  const domainHealths = domainIds.map(id => calculateDomainHealth(id, members, settings));

  const totalEngagement = members.reduce((acc, m) => acc + m.engagementScore, 0);
  const currentScore = parseFloat((totalEngagement / totalMembers).toFixed(1));
  const previousScore = 75.8; // Previous month baseline
  const deltaPercent = parseFloat((((currentScore - previousScore) / previousScore) * 100).toFixed(1));

  const avgAttendance = parseFloat((members.reduce((acc, m) => acc + m.attendanceRate, 0) / totalMembers).toFixed(1));
  const avgTaskCompletion = parseFloat((members.reduce((acc, m) => acc + m.taskCompletionRate, 0) / totalMembers).toFixed(1));
  const avgProjectParticipation = parseFloat((members.reduce((acc, m) => acc + m.projectParticipationRate, 0) / totalMembers).toFixed(1));
  const avgWorkshopParticipation = parseFloat((members.reduce((acc, m) => acc + m.workshopParticipationRate, 0) / totalMembers).toFixed(1));
  const totalContributions = members.reduce((acc, m) => acc + m.contributionCount, 0);

  const archetypeBreakdown: Record<Archetype, number> = {
    'Core Member': 0,
    'Builder': 0,
    'Learner': 0,
    'Contributor': 0,
    'Mentor': 0,
    'Emerging': 0,
    'At Risk': 0,
    'Silent Contributor': 0
  };

  members.forEach(m => {
    if (archetypeBreakdown[m.archetype] !== undefined) {
      archetypeBreakdown[m.archetype]++;
    }
  });

  return {
    currentScore,
    previousScore,
    deltaPercent,
    trend: deltaPercent > 1.0 ? 'Increasing' : (deltaPercent < -1.0 ? 'Declining' : 'Stable'),
    totalMembers,
    activeMembers: totalMembers - archetypeBreakdown['At Risk'],
    atRiskMembers: archetypeBreakdown['At Risk'],
    silentContributors: archetypeBreakdown['Silent Contributor'],
    coreMembers: archetypeBreakdown['Core Member'],
    builders: archetypeBreakdown['Builder'],
    learners: archetypeBreakdown['Learner'],
    avgAttendance,
    avgTaskCompletion,
    avgProjectParticipation,
    avgWorkshopParticipation,
    totalContributions,
    domainHealths,
    archetypeBreakdown
  };
}
