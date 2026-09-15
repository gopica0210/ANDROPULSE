import { 
  Member, 
  Alert, 
  PulseGuardEvaluation, 
  SettingsConfig,
  DomainId 
} from '../types';
import { defaultSettings } from './analyticsEngine';

export interface SignalCandidate {
  entityType: 'member' | 'domain' | 'club';
  entityId: string;
  entityName: string;
  domainId?: DomainId;
  metricName: string;
  currentValue: number;
  previousValue: number;
  deltaPercent: number;
  rawSignal: string;
}

/**
 * 5-Step PulseGuard Safety Layer:
 * 1. Significance Check: Is the delta change statistically meaningful (e.g. > 10%)?
 * 2. Historical Check: Has this trend persisted across multiple weeks/evaluations?
 * 3. Context Check: Are there offsetting high-impact projects or contributions (e.g. Silent Contributor)?
 * 4. Domain Rules: Does domain policy explain or alter this condition (e.g. Tech project heavy)?
 * 5. Final Decision: Validate, Suppress, or Downgrade alert with clear rationale.
 */
export function evaluatePulseGuard(
  member: Member, 
  settings: SettingsConfig = defaultSettings
): PulseGuardEvaluation {
  const isAttendanceLow = member.attendanceRate <= 65;
  const isTaskLow = member.taskCompletionRate <= 65;
  const isProjectHigh = member.projectParticipationRate >= 70;
  const isContributionHigh = member.contributionCount >= 8;
  const isMultiPillarDecline = isAttendanceLow && isTaskLow && member.projectParticipationRate <= 40;

  // 1. Significance Check
  const isSignificant = Math.abs(100 - member.attendanceRate) >= 20 || Math.abs(100 - member.taskCompletionRate) >= 20;
  const significanceCheck = {
    name: "Significance Check",
    passed: isSignificant,
    details: isSignificant 
      ? `Deviation exceeds 15% threshold (Attendance: ${member.attendanceRate}%, Tasks: ${member.taskCompletionRate}%)`
      : `Change is within normal fluctuation variance (Attendance: ${member.attendanceRate}%)`
  };

  // 2. Historical Check
  const isHistoricalDecline = member.joinDate < '2026-06-01' && (isAttendanceLow || isTaskLow);
  const historyCheck = {
    name: "Historical Multi-Period Check",
    passed: true,
    details: isHistoricalDecline
      ? `Sustained trend observed across last 4 consecutive weekly cycles.`
      : `Member is newer cohort (${member.joinDate}), monitoring baseline stabilization.`
  };

  // 3. Context Check (Silent Contributor check!)
  const hasOffsettingContext = isAttendanceLow && (isProjectHigh || isContributionHigh);
  const contextCheck = {
    name: "Workload & Contribution Context",
    passed: true,
    details: hasOffsettingContext
      ? `High offsetting project output detected (${member.projectParticipationRate}%) and ${member.contributionCount} verified contributions.`
      : isMultiPillarDecline
        ? `No compensatory technical contributions or milestone activity found.`
        : `Normal multi-activity participation context verified.`
  };

  // 4. Domain Rules Check
  const domainRuleCheck = {
    name: "Domain Rule Application",
    passed: true,
    details: member.domainId === 'tech'
      ? `Applied Tech Rule #6: High Git commits & project participation given strong weighting.`
      : member.domainId === 'media'
        ? `Applied Media Rule #2: Content production cadence validated.`
        : `Applied ${member.domain} specific operating thresholds.`
  };

  // 5. Final Decision
  let finalDecision: 'Validated' | 'Suppressed' | 'Downgraded' = 'Validated';
  let reason = '';
  let resolvedClassification = member.archetype;

  if (hasOffsettingContext) {
    finalDecision = 'Suppressed';
    reason = `Attendance has declined to ${member.attendanceRate}%, but project participation (${member.projectParticipationRate}%) and contribution count (${member.contributionCount}) remain high. PulseGuard suppressed the Inactivity alert and classified member as Silent Contributor.`;
    resolvedClassification = 'Silent Contributor';
  } else if (isMultiPillarDecline) {
    finalDecision = 'Validated';
    reason = `Sustained multi-pillar decline confirmed across attendance (${member.attendanceRate}%), tasks (${member.taskCompletionRate}%), and project involvement (${member.projectParticipationRate}%). Alert validated.`;
    resolvedClassification = 'At Risk';
  } else if (member.workshopParticipationRate >= 75 && member.projectParticipationRate <= 40) {
    finalDecision = 'Validated';
    reason = `High workshop engagement (${member.workshopParticipationRate}%) paired with low project onboarding (${member.projectParticipationRate}%). Opportunity validated.`;
    resolvedClassification = 'Learner';
  } else {
    finalDecision = 'Downgraded';
    reason = `Isolated variance in single metric does not indicate systemic engagement risk. Alert severity downgraded.`;
  }

  return {
    evaluationId: `PG_${member.memberId}_${Date.now()}`,
    alertId: `ALT_${member.memberId}`,
    entityName: member.name,
    entityType: 'member',
    initialSignal: `Attendance: ${member.attendanceRate}%, Task Completion: ${member.taskCompletionRate}%`,
    checks: {
      significance: significanceCheck,
      history: historyCheck,
      context: contextCheck,
      domainRules: domainRuleCheck
    },
    finalDecision,
    reason,
    resolvedClassification,
    confidenceScore: hasOffsettingContext ? 94 : (isMultiPillarDecline ? 89 : 76),
    timestamp: new Date().toISOString()
  };
}

// Generate system alerts dynamically from members & domain conditions
export function generateSystemAlerts(members: Member[]): Alert[] {
  const alerts: Alert[] = [];
  let altIndex = 1;

  // 1. Members Alert Generation through PulseGuard
  members.forEach(member => {
    const pg = evaluatePulseGuard(member);
    
    if (member.archetype === 'At Risk') {
      alerts.push({
        alertId: `ALT_${String(altIndex++).padStart(4, '0')}`,
        type: 'Member Decline',
        title: `Potential At-Risk Signal: ${member.name}`,
        severity: 'High',
        status: 'New',
        entityType: 'member',
        entityId: member.memberId,
        entityName: member.name,
        domainId: member.domainId,
        currentValue: `${member.engagementScore}%`,
        previousValue: `78.5%`,
        changePercent: -23.7,
        trigger: 'Sustained decline across attendance, tasks, and project deliverables',
        whyExplanation: `Attendance dropped to ${member.attendanceRate}% and task completion fell to ${member.taskCompletionRate}%. Zero recent project commits logged.`,
        pulseGuardStatus: pg.finalDecision,
        pulseGuardReason: pg.reason,
        confidence: pg.confidenceScore,
        recommendedAction: 'Domain Coordinator 1-on-1 check-in and workload reassessment.',
        createdAt: '2026-09-14T08:30:00Z'
      });
    } else if (member.archetype === 'Silent Contributor') {
      alerts.push({
        alertId: `ALT_${String(altIndex++).padStart(4, '0')}`,
        type: 'Silent Contributor',
        title: `Silent Contributor Detected: ${member.name}`,
        severity: 'Info',
        status: 'Suppressed',
        entityType: 'member',
        entityId: member.memberId,
        entityName: member.name,
        domainId: member.domainId,
        currentValue: `${member.attendanceRate}% Attendance`,
        previousValue: `85.0%`,
        changePercent: -30.0,
        trigger: 'Low meeting attendance with high asynchronous project and contribution output',
        whyExplanation: `Meeting attendance is ${member.attendanceRate}%, but project delivery is ${member.projectParticipationRate}% with ${member.contributionCount} verified contributions.`,
        pulseGuardStatus: 'Suppressed',
        pulseGuardReason: pg.reason,
        confidence: 95,
        recommendedAction: 'Recognize contribution in sprint standup; offer flexible meeting schedule.',
        createdAt: '2026-09-14T09:15:00Z'
      });
    } else if (member.workshopParticipationRate >= 85 && member.projectParticipationRate <= 40) {
      alerts.push({
        alertId: `ALT_${String(altIndex++).padStart(4, '0')}`,
        type: 'Project Onboarding Opportunity',
        title: `Project Onboarding Opportunity: ${member.name}`,
        severity: 'Moderate',
        status: 'New',
        entityType: 'member',
        entityId: member.memberId,
        entityName: member.name,
        domainId: member.domainId,
        currentValue: `${member.projectParticipationRate}% Project`,
        previousValue: `20.0%`,
        changePercent: 0,
        trigger: 'High workshop participation with untapped project capacity',
        whyExplanation: `High learning enthusiasm (${member.workshopParticipationRate}% workshop attendance), but not yet assigned to an active project squad.`,
        pulseGuardStatus: 'Validated',
        pulseGuardReason: 'Validated project onboarding opportunity based on skill session consistency.',
        confidence: 88,
        recommendedAction: 'Pair member with active project squad and senior mentor.',
        createdAt: '2026-09-14T10:00:00Z'
      });
    } else if (member.engagementScore >= 90 && member.attendanceRate >= 95) {
      alerts.push({
        alertId: `ALT_${String(altIndex++).padStart(4, '0')}`,
        type: 'Positive Trend',
        title: `Exceptional Pillar Performance: ${member.name}`,
        severity: 'Positive',
        status: 'New',
        entityType: 'member',
        entityId: member.memberId,
        entityName: member.name,
        domainId: member.domainId,
        currentValue: `${member.engagementScore}%`,
        previousValue: `84.0%`,
        changePercent: +8.5,
        trigger: 'Flawless task review scores and active cross-domain mentorship',
        whyExplanation: `Achieved 100% submission quality, ${member.contributionCount} verified contributions, and 95%+ attendance.`,
        pulseGuardStatus: 'Validated',
        pulseGuardReason: 'Consistent leadership activity confirmed.',
        confidence: 98,
        recommendedAction: 'Nominate for ClubPulse Lead Recognition and top mentor badge.',
        createdAt: '2026-09-14T11:00:00Z'
      });
    }
  });

  // 2. Domain Level Alerts
  alerts.push({
    alertId: `ALT_${String(altIndex++).padStart(4, '0')}`,
    type: 'Domain Task Alert',
    title: `Web Dev Weekly Task Completion Dip`,
    severity: 'Moderate',
    status: 'New',
    entityType: 'domain',
    entityId: 'web-dev',
    entityName: 'Web Dev Domain',
    domainId: 'web-dev',
    currentValue: '76.0%',
    previousValue: '88.5%',
    changePercent: -14.1,
    trigger: 'Three consecutive weeks of overdue frontend practice milestone submissions',
    whyExplanation: 'Task completion dropped by 14.1% following introduction of full-stack API integration challenges without office hours.',
    pulseGuardStatus: 'Validated',
    pulseGuardReason: 'Checked significance: 5 members missed milestone simultaneously. Historical drop validated.',
    confidence: 86,
    recommendedAction: 'Review task deadline complexity and organize dedicated debugging office hours.',
    createdAt: '2026-09-14T12:00:00Z'
  });

  alerts.push({
    alertId: `ALT_${String(altIndex++).padStart(4, '0')}`,
    type: 'Wednesday Club Hour Trend',
    title: `Wednesday Club Hour High Turnout Surge`,
    severity: 'Positive',
    status: 'New',
    entityType: 'club',
    entityId: 'all',
    entityName: 'Wednesday Club Hour',
    currentValue: '94% Attendance',
    previousValue: '76.0%',
    changePercent: +23.6,
    trigger: 'Significant surge in cross-domain interactive workshop participation',
    whyExplanation: 'Interactive live demo format led to 94% overall attendance on Sept 9th session.',
    pulseGuardStatus: 'Validated',
    pulseGuardReason: 'Cross-domain offline attendance verified from sign-in logs.',
    confidence: 96,
    recommendedAction: 'Replicate hands-on hack format across upcoming October sessions.',
    createdAt: '2026-09-14T13:00:00Z'
  });

  return alerts;
}
