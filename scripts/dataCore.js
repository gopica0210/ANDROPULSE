import fs from 'fs';
import path from 'path';

// 1. Domains
const domains = [
  {
    id: "tech",
    name: "Tech",
    description: "Core algorithms, competitive programming, DSA sprints, technical problem solving and systems.",
    meetingDay: "Monday",
    meetingTime: "8:00 PM",
    meetingMode: "Online",
    focus: "DSA, coding practice, technical problem solving",
    color: "#3B82F6",
    icon: "Code2",
    active: true
  },
  {
    id: "web-dev",
    name: "Web Dev",
    description: "Full-stack development, modern web applications, APIs, UI implementation, and cloud deployment.",
    meetingDay: "Tuesday",
    meetingTime: "8:00 PM",
    meetingMode: "Online",
    focus: "Frontend, backend, APIs, deployment",
    color: "#10B981",
    icon: "Globe",
    active: true
  },
  {
    id: "design",
    name: "Design",
    description: "UI/UX, design systems, Figma component architectures, visual brand identities and user research.",
    meetingDay: "Wednesday",
    meetingTime: "7:00 PM",
    meetingMode: "Online",
    focus: "UI/UX, graphics, branding, design systems",
    color: "#EC4899",
    icon: "Palette",
    active: true
  },
  {
    id: "pr",
    name: "PR",
    description: "Public relations, industry partnerships, campus outreach, event sponsorship, and brand communication.",
    meetingDay: "Thursday",
    meetingTime: "8:00 PM",
    meetingMode: "Online",
    focus: "Outreach, partnerships, communication, campaigns",
    color: "#F59E0B",
    icon: "Megaphone",
    active: true
  },
  {
    id: "media",
    name: "Media",
    description: "Digital storytelling, photography, reels production, video editing, and social media calendar execution.",
    meetingDay: "Friday",
    meetingTime: "7:30 PM",
    meetingMode: "Online",
    focus: "Photography, video, social media, content production",
    color: "#8B5CF6",
    icon: "Video",
    active: true
  },
  {
    id: "rnd",
    name: "Research & Development",
    description: "Emerging tech prototypes, exploratory AI research, literature reviews, and innovation studies.",
    meetingDay: "Saturday",
    meetingTime: "6:00 PM",
    meetingMode: "Online",
    focus: "Research, experimentation, innovation, documentation",
    color: "#06B6D4",
    icon: "FlaskConical",
    active: true
  }
];

// 2. Domain Rules (36 rules, 6 per domain)
const domainRules = [
  { ruleId: "R01", domainId: "tech", domain: "Tech", ruleNumber: 1, rule: "Weekly domain meeting every Monday at 8 PM online.", metric: "attendance", threshold: 75, weight: 25 },
  { ruleId: "R02", domainId: "tech", domain: "Tech", ruleNumber: 2, rule: "Complete 5 LeetCode problems per week.", metric: "leetcode", threshold: 5, weight: 25 },
  { ruleId: "R03", domainId: "tech", domain: "Tech", ruleNumber: 3, rule: "Weekly technical task is assigned, submitted, checked, and discussed.", metric: "task_completion", threshold: 80, weight: 20 },
  { ruleId: "R04", domainId: "tech", domain: "Tech", ruleNumber: 4, rule: "Attend at least 75% of domain meetings.", metric: "attendance_threshold", threshold: 75, weight: 10 },
  { ruleId: "R05", domainId: "tech", domain: "Tech", ruleNumber: 5, rule: "Participate in at least one technical discussion/code review per month.", metric: "code_review", threshold: 1, weight: 10 },
  { ruleId: "R06", domainId: "tech", domain: "Tech", ruleNumber: 6, rule: "Project members must maintain meaningful Git commits or documented technical work.", metric: "git_activity", threshold: 2, weight: 10 },

  { ruleId: "R07", domainId: "web-dev", domain: "Web Dev", ruleNumber: 1, rule: "Weekly domain meeting every Tuesday at 8 PM online.", metric: "attendance", threshold: 75, weight: 25 },
  { ruleId: "R08", domainId: "web-dev", domain: "Web Dev", ruleNumber: 2, rule: "Complete one web-development practice task per week.", metric: "task_completion", threshold: 80, weight: 25 },
  { ruleId: "R09", domainId: "web-dev", domain: "Web Dev", ruleNumber: 3, rule: "Project members must make at least 2 meaningful commits per week.", metric: "git_commits", threshold: 2, weight: 20 },
  { ruleId: "R10", domainId: "web-dev", domain: "Web Dev", ruleNumber: 4, rule: "Participate in one code review or debugging discussion each month.", metric: "code_review", threshold: 1, weight: 10 },
  { ruleId: "R11", domainId: "web-dev", domain: "Web Dev", ruleNumber: 5, rule: "Attend at least 75% of domain meetings.", metric: "attendance_threshold", threshold: 75, weight: 10 },
  { ruleId: "R12", domainId: "web-dev", domain: "Web Dev", ruleNumber: 6, rule: "Major project milestones must be documented before the next review.", metric: "milestones", threshold: 1, weight: 10 },

  { ruleId: "R13", domainId: "design", domain: "Design", ruleNumber: 1, rule: "Weekly domain meeting every Wednesday at 7 PM online.", metric: "attendance", threshold: 75, weight: 25 },
  { ruleId: "R14", domainId: "design", domain: "Design", ruleNumber: 2, rule: "Submit one design exercise or design improvement each week.", metric: "task_completion", threshold: 80, weight: 25 },
  { ruleId: "R15", domainId: "design", domain: "Design", ruleNumber: 3, rule: "Maintain Figma/design files with clear versions and component naming.", metric: "figma_hygiene", threshold: 1, weight: 15 },
  { ruleId: "R16", domainId: "design", domain: "Design", ruleNumber: 4, rule: "Participate in at least one peer design review per month.", metric: "design_review", threshold: 1, weight: 15 },
  { ruleId: "R17", domainId: "design", domain: "Design", ruleNumber: 5, rule: "Attend at least 75% of domain meetings.", metric: "attendance_threshold", threshold: 75, weight: 10 },
  { ruleId: "R18", domainId: "design", domain: "Design", ruleNumber: 6, rule: "Project designs must follow the club's approved visual guidelines.", metric: "brand_compliance", threshold: 1, weight: 10 },

  { ruleId: "R19", domainId: "pr", domain: "PR", ruleNumber: 1, rule: "Weekly domain meeting every Thursday at 8 PM online.", metric: "attendance", threshold: 75, weight: 25 },
  { ruleId: "R20", domainId: "pr", domain: "PR", ruleNumber: 2, rule: "Complete one outreach/campaign task every week.", metric: "task_completion", threshold: 80, weight: 25 },
  { ruleId: "R21", domainId: "pr", domain: "PR", ruleNumber: 3, rule: "Maintain a documented outreach pipeline with status and follow-up date.", metric: "pipeline_logging", threshold: 1, weight: 15 },
  { ruleId: "R22", domainId: "pr", domain: "PR", ruleNumber: 4, rule: "Participate in at least 2 meaningful outreach or partnership activities per month.", metric: "outreach_activity", threshold: 2, weight: 15 },
  { ruleId: "R23", domainId: "pr", domain: "PR", ruleNumber: 5, rule: "Attend at least 75% of domain meetings.", metric: "attendance_threshold", threshold: 75, weight: 10 },
  { ruleId: "R24", domainId: "pr", domain: "PR", ruleNumber: 6, rule: "External communication must follow approved club messaging and escalation rules.", metric: "messaging_compliance", threshold: 1, weight: 10 },

  { ruleId: "R25", domainId: "media", domain: "Media", ruleNumber: 1, rule: "Weekly domain meeting every Friday at 7:30 PM online.", metric: "attendance", threshold: 75, weight: 25 },
  { ruleId: "R26", domainId: "media", domain: "Media", ruleNumber: 2, rule: "Produce at least one approved content asset per week.", metric: "task_completion", threshold: 80, weight: 25 },
  { ruleId: "R27", domainId: "media", domain: "Media", ruleNumber: 3, rule: "Follow the club content calendar and submission deadlines.", metric: "calendar_adherence", threshold: 1, weight: 15 },
  { ruleId: "R28", domainId: "media", domain: "Media", ruleNumber: 4, rule: "Participate in at least one photo/video/content production activity per month.", metric: "production_activity", threshold: 1, weight: 15 },
  { ruleId: "R29", domainId: "media", domain: "Media", ruleNumber: 5, rule: "Attend at least 75% of domain meetings.", metric: "attendance_threshold", threshold: 75, weight: 10 },
  { ruleId: "R30", domainId: "media", domain: "Media", ruleNumber: 6, rule: "Published content must pass the required review before release.", metric: "review_pass", threshold: 1, weight: 10 },

  { ruleId: "R31", domainId: "rnd", domain: "Research & Development", ruleNumber: 1, rule: "Weekly domain meeting every Saturday at 6 PM online.", metric: "attendance", threshold: 75, weight: 25 },
  { ruleId: "R32", domainId: "rnd", domain: "Research & Development", ruleNumber: 2, rule: "Complete one research/experimentation task per week.", metric: "task_completion", threshold: 80, weight: 25 },
  { ruleId: "R33", domainId: "rnd", domain: "Research & Development", ruleNumber: 3, rule: "Maintain a research log with sources, findings, and next steps.", metric: "research_log", threshold: 1, weight: 15 },
  { ruleId: "R34", domainId: "rnd", domain: "Research & Development", ruleNumber: 4, rule: "Present or document at least one finding every month.", metric: "finding_presentation", threshold: 1, weight: 15 },
  { ruleId: "R35", domainId: "rnd", domain: "Research & Development", ruleNumber: 5, rule: "Attend at least 75% of domain meetings.", metric: "attendance_threshold", threshold: 75, weight: 10 },
  { ruleId: "R36", domainId: "rnd", domain: "Research & Development", ruleNumber: 6, rule: "Experimental claims must be supported by evidence or clearly marked as hypotheses.", metric: "evidence_standard", threshold: 1, weight: 10 }
];

// 3. Domain Summary Benchmark
const domainSummary = [
  { domain: "Tech", domainId: "tech", members: 20, avgAttendance: 74.8, avgTaskCompletion: 74.9, avgProjectParticipation: 69.2, avgWorkshopParticipation: 68.5, totalContributions: 153, avgEngagementScore: 72.6 },
  { domain: "Web Dev", domainId: "web-dev", members: 20, avgAttendance: 71.5, avgTaskCompletion: 76.0, avgProjectParticipation: 74.7, avgWorkshopParticipation: 66.5, totalContributions: 143, avgEngagementScore: 73.2 },
  { domain: "Design", domainId: "design", members: 20, avgAttendance: 74.5, avgTaskCompletion: 75.5, avgProjectParticipation: 71.2, avgWorkshopParticipation: 70.8, totalContributions: 150, avgEngagementScore: 73.1 },
  { domain: "PR", domainId: "pr", members: 20, avgAttendance: 72.2, avgTaskCompletion: 78.2, avgProjectParticipation: 71.0, avgWorkshopParticipation: 70.5, totalContributions: 140, avgEngagementScore: 72.9 },
  { domain: "Media", domainId: "media", members: 20, avgAttendance: 74.1, avgTaskCompletion: 73.0, avgProjectParticipation: 73.3, avgWorkshopParticipation: 71.7, totalContributions: 139, avgEngagementScore: 72.9 },
  { domain: "Research & Development", domainId: "rnd", members: 20, avgAttendance: 74.8, avgTaskCompletion: 75.6, avgProjectParticipation: 72.2, avgWorkshopParticipation: 75.1, totalContributions: 165, avgEngagementScore: 74.1 }
];

export { domains, domainRules, domainSummary };
