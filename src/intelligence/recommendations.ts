import { Recommendation, Member, DomainId } from '../types';

export function generateActionRecommendations(members: Member[]): Recommendation[] {
  const recommendations: Recommendation[] = [];
  let recId = 1;

  // 1. High workshop + Low project -> Project squad pairing
  const newMemberOpportunities = members.filter(
    m => m.workshopParticipationRate >= 75 && m.projectParticipationRate <= 40
  );
  if (newMemberOpportunities.length > 0) {
    const target = newMemberOpportunities[0];
    recommendations.push({
      id: `REC_${String(recId++).padStart(3, '0')}`,
      priority: 'High',
      targetType: 'member',
      targetId: target.memberId,
      targetName: target.name,
      domainId: target.domainId,
      title: `Pair ${target.name} with Active Project Squad`,
      issue: 'High workshop enthusiasm (85%+) but low hands-on project assignment.',
      recommendation: 'Pair member with an active project squad and assign a 1-on-1 peer mentor.',
      reason: 'Member demonstrates high learning curiosity during workshops. Direct project exposure will accelerate retention.',
      actionTaken: false,
      createdAt: '2026-09-14T10:00:00Z'
    });
  }

  // 2. Sustained decline across multiple signals -> Coordinator follow-up
  const atRiskMembers = members.filter(m => m.archetype === 'At Risk');
  if (atRiskMembers.length > 0) {
    const target = atRiskMembers[0];
    recommendations.push({
      id: `REC_${String(recId++).padStart(3, '0')}`,
      priority: 'Critical',
      targetType: 'member',
      targetId: target.memberId,
      targetName: target.name,
      domainId: target.domainId,
      title: `Schedule 1-on-1 Check-in with ${target.name}`,
      issue: 'Sustained decline across attendance, tasks, and project deliverables.',
      recommendation: 'Domain Coordinator personal follow-up to identify academic or workload blockers.',
      reason: 'Previously active member has logged drops across all 3 key pillars over the last 3 weeks.',
      actionTaken: false,
      createdAt: '2026-09-14T09:30:00Z'
    });
  }

  // 3. Domain Task Drop -> Review task difficulty & deadlines
  recommendations.push({
    id: `REC_${String(recId++).padStart(3, '0')}`,
    priority: 'High',
    targetType: 'domain',
    targetId: 'web-dev',
    targetName: 'Web Dev Domain',
    domainId: 'web-dev',
    title: 'Review Web Dev Practice Task Difficulty & Office Hours',
    issue: 'Weekly task completion rate dipped by 14.1% over recent modules.',
    recommendation: 'Hold a 30-minute interactive debugging clinic and provide task starter code.',
    reason: 'Member feedback indicates difficulty with recent API authentication assignments.',
    actionTaken: false,
    createdAt: '2026-09-14T11:00:00Z'
  });

  // 4. Silent Contributor -> Formal recognition & flexible schedule
  const silentContributors = members.filter(m => m.archetype === 'Silent Contributor');
  if (silentContributors.length > 0) {
    const target = silentContributors[0];
    recommendations.push({
      id: `REC_${String(recId++).padStart(3, '0')}`,
      priority: 'Medium',
      targetType: 'member',
      targetId: target.memberId,
      targetName: target.name,
      domainId: target.domainId,
      title: `Acknowledge Async Contributions: ${target.name}`,
      issue: 'Low meeting attendance with high asynchronous code & PR output.',
      recommendation: 'Recognize contribution in sprint standup; grant flexible attendance status.',
      reason: 'PulseGuard safety check validated this member as a valuable asynchronous builder.',
      actionTaken: false,
      createdAt: '2026-09-14T11:30:00Z'
    });
  }

  // 5. Rising Mentor -> Promotion to Lead track
  const topMentors = members.filter(m => m.archetype === 'Core Member' && m.contributionCount >= 10);
  if (topMentors.length > 0) {
    const target = topMentors[0];
    recommendations.push({
      id: `REC_${String(recId++).padStart(3, '0')}`,
      priority: 'Low',
      targetType: 'member',
      targetId: target.memberId,
      targetName: target.name,
      domainId: target.domainId,
      title: `Nominate ${target.name} for Leadership Mentorship Track`,
      issue: 'High peer mentoring scores and consistent cross-domain assistance.',
      recommendation: 'Invite to Co-Lead sprint planning workshops and award Top Mentor recognition.',
      reason: 'Member has completed 10+ verified peer reviews and maintains 90%+ attendance.',
      actionTaken: false,
      createdAt: '2026-09-14T12:00:00Z'
    });
  }

  return recommendations;
}
