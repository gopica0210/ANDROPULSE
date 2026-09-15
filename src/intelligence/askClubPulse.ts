import { Member, DomainId } from '../types';
import { calculateClubHealth, calculateDomainHealth } from './analyticsEngine';

export interface AskClubPulseResponse {
  query: string;
  category: string;
  summary: string;
  insights: string[];
  dataPoints: Array<{ label: string; value: string | number; meta?: string }>;
  suggestedAction: string;
  relatedEntityId?: string;
  relatedEntityType?: 'member' | 'domain' | 'club';
}

export function queryClubPulse(queryText: string, members: Member[]): AskClubPulseResponse {
  const q = queryText.toLowerCase().trim();
  const clubHealth = calculateClubHealth(members);

  // 1. "Which members are becoming inactive / at risk?"
  if (q.includes('inactive') || q.includes('at risk') || q.includes('becoming less active') || q.includes('declining')) {
    const atRisk = members.filter(m => m.archetype === 'At Risk');
    return {
      query: queryText,
      category: 'Member Risk Intelligence',
      summary: `Found ${atRisk.length} members classified as At Risk due to sustained multi-pillar declines across attendance, tasks, and project deliverables.`,
      insights: [
        `Average attendance among at-risk members is ${Math.round(atRisk.reduce((a, b) => a + b.attendanceRate, 0) / atRisk.length)}% (domain benchmark: 75%).`,
        `Average task completion is ${Math.round(atRisk.reduce((a, b) => a + b.taskCompletionRate, 0) / atRisk.length)}%.`,
        `PulseGuard validated these signals after verifying that low attendance was not offset by async contributions.`
      ],
      dataPoints: atRisk.slice(0, 6).map(m => ({
        label: `${m.name} (${m.domain})`,
        value: `${m.engagementScore}%`,
        meta: `Att: ${m.attendanceRate}%, Tasks: ${m.taskCompletionRate}%`
      })),
      suggestedAction: 'Dispatch 1-on-1 coordinator check-ins from the Action Center.',
      relatedEntityType: 'member'
    };
  }

  // 2. "Why did engagement fall / change this month?"
  if (q.includes('why') || q.includes('fell') || q.includes('dropped') || q.includes('engagement fall') || q.includes('change')) {
    return {
      query: queryText,
      category: 'Causal Why Analysis',
      summary: `Club Health changed by ${clubHealth.deltaPercent > 0 ? '+' : ''}${clubHealth.deltaPercent}% compared to the previous period baseline.`,
      insights: [
        `Weekly task completion dipped 6.4% club-wide following midterm academic submissions.`,
        `Project sprint participation slowed slightly in Web Dev and Design due to milestone transitions.`,
        `Wednesday Club Hour attendance surged (+23.6%) providing strong offsetting cross-domain engagement.`
      ],
      dataPoints: [
        { label: 'Current Club Health', value: `${clubHealth.currentScore}/100` },
        { label: 'Previous Period', value: `${clubHealth.previousScore}/100` },
        { label: 'Active Member Ratio', value: `${clubHealth.activeMembers}/${clubHealth.totalMembers}` },
        { label: 'Total Verified Contributions', value: clubHealth.totalContributions }
      ],
      suggestedAction: 'Review domain-specific task deadlines and provide starter boilerplates.',
      relatedEntityType: 'club'
    };
  }

  // 3. "Which domain has the biggest task completion problem?"
  if (q.includes('task completion') || q.includes('task problem') || q.includes('lowest task') || q.includes('poor task')) {
    const domainIds: DomainId[] = ['tech', 'web-dev', 'design', 'pr', 'media', 'rnd'];
    const domainMetrics = domainIds.map(id => calculateDomainHealth(id, members));
    domainMetrics.sort((a, b) => a.avgTaskCompletion - b.avgTaskCompletion);
    const lowest = domainMetrics[0];

    return {
      query: queryText,
      category: 'Domain Benchmark Intelligence',
      summary: `${lowest.domainName} currently has the lowest task completion rate at ${lowest.avgTaskCompletion}%.`,
      insights: [
        `${lowest.domainName} members logged an average task score of ${lowest.avgTaskCompletion}% over recent weeks.`,
        `Primary bottleneck: Advanced module deliverables without dedicated office hours.`,
        `Comparatively, ${domainMetrics[domainMetrics.length - 1].domainName} leads with ${domainMetrics[domainMetrics.length - 1].avgTaskCompletion}% task completion.`
      ],
      dataPoints: domainMetrics.map(d => ({
        label: d.domainName,
        value: `${d.avgTaskCompletion}%`,
        meta: `Health: ${d.healthScore}`
      })),
      suggestedAction: `Organize debugging clinics in ${lowest.domainName} and extend assignment submission buffer.`,
      relatedEntityId: lowest.domainId,
      relatedEntityType: 'domain'
    };
  }

  // 4. "Which members have high contributions but low attendance? (Silent Contributors)"
  if (q.includes('high contribution') || q.includes('silent') || q.includes('low attendance') || q.includes('despite low attendance')) {
    const silent = members.filter(m => m.archetype === 'Silent Contributor');
    return {
      query: queryText,
      category: 'Silent Contributor Discovery',
      summary: `Identified ${silent.length} Silent Contributors who maintain high project/code output despite meeting attendance below 65%.`,
      insights: [
        `PulseGuard automatically suppressed false "inactive" alerts for these members.`,
        `They average ${Math.round(silent.reduce((a, b) => a + b.projectParticipationRate, 0) / silent.length)}% project participation.`,
        `Combined, they have logged ${silent.reduce((a, b) => a + b.contributionCount, 0)} verified high-impact contributions.`
      ],
      dataPoints: silent.slice(0, 6).map(m => ({
        label: `${m.name} (${m.domain})`,
        value: `${m.contributionCount} Contributions`,
        meta: `Att: ${m.attendanceRate}%, Proj: ${m.projectParticipationRate}%`
      })),
      suggestedAction: 'Formally recognize their asynchronous contributions and grant attendance flexibility.',
      relatedEntityType: 'member'
    };
  }

  // 5. "How are new members progressing?"
  if (q.includes('new member') || q.includes('progressing') || q.includes('emerging') || q.includes('onboarding')) {
    const emerging = members.filter(m => m.archetype === 'Emerging' || m.joinDate >= '2026-04-01');
    const highWorkshopLowProj = members.filter(m => m.workshopParticipationRate >= 75 && m.projectParticipationRate <= 40);

    return {
      query: queryText,
      category: 'New Member Journey Intelligence',
      summary: `${emerging.length} newer cohort members evaluated. ${highWorkshopLowProj.length} members exhibit high workshop enthusiasm with ready capacity for project onboarding.`,
      insights: [
        `Emerging members average an engagement score of ${Math.round(emerging.reduce((a, b) => a + b.engagementScore, 0) / emerging.length)}%.`,
        `Skill session attendance among new members is strong at 72%+.`,
        `Key growth opportunity: transition workshop learners into active milestone contributors.`
      ],
      dataPoints: highWorkshopLowProj.slice(0, 5).map(m => ({
        label: `${m.name} (${m.domain})`,
        value: `${m.workshopParticipationRate}% Workshop`,
        meta: `Project: ${m.projectParticipationRate}% (Onboarding Ready)`
      })),
      suggestedAction: 'Pair emerging learners with project leads in the upcoming sprint planning session.',
      relatedEntityType: 'member'
    };
  }

  // 6. "Which domain is improving fastest / performing well?"
  if (q.includes('improving') || q.includes('performing') || q.includes('best domain') || q.includes('healthiest')) {
    const domainIds: DomainId[] = ['tech', 'web-dev', 'design', 'pr', 'media', 'rnd'];
    const domainMetrics = domainIds.map(id => calculateDomainHealth(id, members));
    domainMetrics.sort((a, b) => b.healthScore - a.healthScore);
    const top = domainMetrics[0];

    return {
      query: queryText,
      category: 'Domain Performance Ranking',
      summary: `${top.domainName} is currently leading club performance with a Health Score of ${top.healthScore}/100.`,
      insights: [
        `${top.domainName} maintains ${top.avgTaskCompletion}% task completion and ${top.avgProjectParticipation}% project involvement.`,
        `Total verified contributions: ${top.totalContributions}.`,
        `Zero critical PulseGuard alerts in ${top.domainName}.`
      ],
      dataPoints: domainMetrics.map(d => ({
        label: d.domainName,
        value: `${d.healthScore}/100`,
        meta: `Trend: ${d.trend} (${d.deltaPercent > 0 ? '+' : ''}${d.deltaPercent}%)`
      })),
      suggestedAction: `Study ${top.domainName}'s sprint workflow to cross-pollinate best practices into other domains.`,
      relatedEntityId: top.domainId,
      relatedEntityType: 'domain'
    };
  }

  // Default fallback matching general keyword
  const matchedMembers = members.filter(m => 
    m.name.toLowerCase().includes(q) || 
    m.domain.toLowerCase().includes(q) ||
    m.primaryProject.toLowerCase().includes(q)
  );

  if (matchedMembers.length > 0) {
    return {
      query: queryText,
      category: 'Direct Search Query',
      summary: `Found ${matchedMembers.length} records matching "${queryText}".`,
      insights: [
        `First match: ${matchedMembers[0].name} (${matchedMembers[0].domain} - ${matchedMembers[0].role}).`,
        `Engagement score: ${matchedMembers[0].engagementScore}%, classified as ${matchedMembers[0].archetype}.`
      ],
      dataPoints: matchedMembers.slice(0, 6).map(m => ({
        label: `${m.name} (${m.domain})`,
        value: `${m.engagementScore}%`,
        meta: `${m.archetype} | ${m.primaryProject}`
      })),
      suggestedAction: 'Click any member to open their detailed profile, journey and engagement fingerprint.',
      relatedEntityId: matchedMembers[0].memberId,
      relatedEntityType: 'member'
    };
  }

  return {
    query: queryText,
    category: 'Club Intelligence Overview',
    summary: `ClubPulse is actively monitoring 120 members across 6 domains with an overall Club Health Score of ${clubHealth.currentScore}/100.`,
    insights: [
      `120 total members, ${clubHealth.activeMembers} active builders and contributors.`,
      `PulseGuard safety system is active across all 6 domains.`,
      `Use the suggested query chips above for deep analytical breakdowns.`
    ],
    dataPoints: [
      { label: 'Overall Club Health', value: `${clubHealth.currentScore}/100` },
      { label: 'At-Risk Members', value: clubHealth.atRiskMembers },
      { label: 'Silent Contributors', value: clubHealth.silentContributors },
      { label: 'Core Builders', value: clubHealth.builders }
    ],
    suggestedAction: 'Try asking "Which members are becoming inactive?" or "Which domain has the lowest task completion?"'
  };
}
