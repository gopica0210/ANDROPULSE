import { Member, PredictiveRisk, RiskDirection, RiskLevel } from '../types';

export function predictMemberEngagementRisk(member: Member): PredictiveRisk {
  const signals: string[] = [];
  let riskScore = 0; // 0 to 100

  // Signal 1: Attendance Trajectory
  if (member.attendanceRate <= 60) {
    signals.push(`Attendance below domain threshold (${member.attendanceRate}%)`);
    riskScore += 30;
  } else if (member.attendanceRate <= 75) {
    signals.push(`Meeting attendance in borderline band (${member.attendanceRate}%)`);
    riskScore += 15;
  }

  // Signal 2: Task Completion Trend
  if (member.taskCompletionRate <= 60) {
    signals.push(`Repeated incomplete weekly tasks (${member.taskCompletionRate}%)`);
    riskScore += 35;
  } else if (member.taskCompletionRate <= 75) {
    signals.push(`Irregular task submissions`);
    riskScore += 15;
  }

  // Signal 3: Project Engagement Lag
  if (member.projectParticipationRate <= 40) {
    signals.push(`Low active project squad engagement (${member.projectParticipationRate}%)`);
    riskScore += 25;
  }

  // Signal 4: Offsetting Contributions (PulseGuard Protection)
  if (member.contributionCount >= 8) {
    signals.push(`High verified peer contribution buffer (${member.contributionCount} contributions)`);
    riskScore -= 30;
  }

  let direction: RiskDirection = 'Stable';
  let riskLevel: RiskLevel = 'Low';
  let recommendedIntervention = 'Continue current development track.';

  if (riskScore >= 55) {
    direction = 'Declining';
    riskLevel = 'High';
    recommendedIntervention = 'Immediate domain lead 1-on-1 check-in & project squad re-assignment.';
  } else if (riskScore >= 30) {
    direction = 'Declining';
    riskLevel = 'Moderate';
    recommendedIntervention = 'Offer asynchronous participation support and task office hours.';
  } else if (member.engagementScore >= 85) {
    direction = 'Increasing';
    riskLevel = 'Low';
    recommendedIntervention = 'Consider for sub-team leadership or mentoring role.';
  }

  // Check if member is a Silent Contributor
  if (member.archetype === 'Silent Contributor') {
    riskLevel = 'Low';
    direction = 'Stable';
    recommendedIntervention = 'Recognize asynchronous contribution; monitor without penalty.';
  }

  return {
    entityId: member.memberId,
    entityName: member.name,
    direction,
    riskLevel,
    confidencePercent: Math.min(95, 65 + Math.round(signals.length * 8)),
    signals: signals.length ? signals : ['Consistent performance across all 5 engagement pillars'],
    pulseGuardValidated: true,
    recommendedIntervention
  };
}

export function generateAllMemberPredictions(members: Member[]): PredictiveRisk[] {
  return members.map(m => predictMemberEngagementRisk(m));
}
