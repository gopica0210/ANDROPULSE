import { WhyAnalysis, WhyFactor, Member, DomainId } from '../types';
import { calculateDomainHealth } from './analyticsEngine';

export function generateMemberWhyAnalysis(member: Member): WhyAnalysis {
  const attDelta = member.attendanceRate - 80;
  const taskDelta = member.taskCompletionRate - 80;
  const projDelta = member.projectParticipationRate - 75;
  const workDelta = member.workshopParticipationRate - 70;
  const contrScore = Math.min(100, Math.round((member.contributionCount / 10) * 100));
  const contrDelta = contrScore - 70;

  const factors: WhyFactor[] = [
    {
      factor: "Task Completion",
      deltaPercent: taskDelta,
      impactWeight: 25,
      direction: taskDelta >= 0 ? 'up' : 'down',
      explanation: taskDelta >= 0 
        ? `Completed weekly tasks reliably with high review scores.` 
        : `Missed ${Math.round(Math.abs(taskDelta) / 12)} recent task milestones.`
    },
    {
      factor: "Project Participation",
      deltaPercent: projDelta,
      impactWeight: 20,
      direction: projDelta >= 0 ? 'up' : 'down',
      explanation: projDelta >= 0 
        ? `Active participation in ${member.primaryProject || 'domain project'}.` 
        : `Minimal commits or sprint milestone involvement.`
    },
    {
      factor: "Meeting Attendance",
      deltaPercent: attDelta,
      impactWeight: 25,
      direction: attDelta >= 0 ? 'up' : 'down',
      explanation: attDelta >= 0 
        ? `Attended ${member.attendanceRate}% of scheduled online domain sessions.` 
        : `Missed multiple weekly meetings (${member.attendanceRate}% attendance).`
    },
    {
      factor: "Workshop Engagement",
      deltaPercent: workDelta,
      impactWeight: 15,
      direction: workDelta >= 0 ? 'up' : 'down',
      explanation: workDelta >= 0 
        ? `Consistently attended skill sessions and Wednesday Club Hour.` 
        : `Low attendance in interactive skill workshops.`
    },
    {
      factor: "Technical & Peer Contributions",
      deltaPercent: contrDelta,
      impactWeight: 15,
      direction: contrDelta >= 0 ? 'up' : 'down',
      explanation: `${member.contributionCount} verified contributions recorded across code reviews, docs, and mentoring.`
    }
  ];

  const overallDelta = parseFloat((member.engagementScore - 75).toFixed(1));

  let summary = '';
  if (member.archetype === 'Silent Contributor') {
    summary = `Although meeting attendance is low (${member.attendanceRate}%), project participation (${member.projectParticipationRate}%) and contribution output (${member.contributionCount} verified) are strong primary drivers maintaining overall value.`;
  } else if (member.archetype === 'At Risk') {
    summary = `Engagement decline is primarily driven by sharp drops in project participation (${projDelta > 0 ? '+' : ''}${projDelta}%) and missed task milestones (${taskDelta > 0 ? '+' : ''}${taskDelta}%).`;
  } else if (member.archetype === 'Core Member') {
    summary = `Outstanding sustained performance driven by 100% submission quality (${member.taskCompletionRate}%) and reliable session attendance (${member.attendanceRate}%).`;
  } else {
    summary = `Steady contribution profile with workshop participation (${member.workshopParticipationRate}%) providing positive learning trajectory.`;
  }

  return {
    title: `Why Analysis: ${member.name}`,
    entityName: member.name,
    overallDeltaPercent: overallDelta,
    factors,
    summaryExplanation: summary
  };
}

export function generateDomainWhyAnalysis(domainId: DomainId, members: Member[]): WhyAnalysis {
  const metrics = calculateDomainHealth(domainId, members);
  
  const factors: WhyFactor[] = [
    {
      factor: "Weekly Task Completion",
      deltaPercent: parseFloat((metrics.avgTaskCompletion - 80).toFixed(1)),
      impactWeight: 30,
      direction: metrics.avgTaskCompletion >= 80 ? 'up' : 'down',
      explanation: metrics.avgTaskCompletion >= 75
        ? `Average task submission across ${metrics.memberCount} members is healthy at ${metrics.avgTaskCompletion}%.`
        : `Average task completion is lagging at ${metrics.avgTaskCompletion}%.`
    },
    {
      factor: "Project Milestone Delivery",
      deltaPercent: parseFloat((metrics.avgProjectParticipation - 75).toFixed(1)),
      impactWeight: 25,
      direction: metrics.avgProjectParticipation >= 75 ? 'up' : 'down',
      explanation: `Project squad participation is ${metrics.avgProjectParticipation}%.`
    },
    {
      factor: "Domain Meeting Attendance",
      deltaPercent: parseFloat((metrics.avgAttendance - 75).toFixed(1)),
      impactWeight: 25,
      direction: metrics.avgAttendance >= 75 ? 'up' : 'down',
      explanation: `Weekly domain meeting attendance sits at ${metrics.avgAttendance}%.`
    },
    {
      factor: "Cross-Domain Contributions",
      deltaPercent: parseFloat((metrics.totalContributions - 140).toFixed(1)),
      impactWeight: 20,
      direction: metrics.totalContributions >= 140 ? 'up' : 'down',
      explanation: `Total of ${metrics.totalContributions} verified contributions logged by domain members.`
    }
  ];

  const summary = `${metrics.domainName} health is ${metrics.healthScore}, with ${metrics.trend.toLowerCase()} trend (${metrics.deltaPercent > 0 ? '+' : ''}${metrics.deltaPercent}%). Main positive driver: ${metrics.primaryDrivers.positive[0] || 'Steady participation'}; primary attention area: ${metrics.primaryDrivers.negative[0] || 'None'}.`;

  return {
    title: `Domain Health Why Analysis: ${metrics.domainName}`,
    entityName: metrics.domainName,
    overallDeltaPercent: metrics.deltaPercent,
    factors,
    summaryExplanation: summary
  };
}
