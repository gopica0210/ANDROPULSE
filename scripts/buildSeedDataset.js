import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

// 4. 120 Members
const members = [
  // Tech
  { memberId: "M001", name: "Arun Kumar", domainId: "tech", domain: "Tech", role: "Chief", joinDate: "2026-02-22", attendanceRate: 93, taskCompletionRate: 90, projectParticipationRate: 93, workshopParticipationRate: 87, contributionCount: 9, engagementScore: 86.3, archetype: "Core Member", primaryProjectId: "P002", primaryProject: "Competitive Coding Tracker" },
  { memberId: "M002", name: "Priya Raj", domainId: "tech", domain: "Tech", role: "Lead", joinDate: "2026-04-08", attendanceRate: 82, taskCompletionRate: 93, projectParticipationRate: 83, workshopParticipationRate: 72, contributionCount: 5, engagementScore: 76.5, archetype: "Builder", primaryProjectId: "P001", primaryProject: "DSA Sprint" },
  { memberId: "M003", name: "Kavin Sharma", domainId: "tech", domain: "Tech", role: "Co-Lead", joinDate: "2026-08-19", attendanceRate: 65, taskCompletionRate: 72, projectParticipationRate: 57, workshopParticipationRate: 57, contributionCount: 7, engagementScore: 68.5, archetype: "Emerging", primaryProjectId: "P002", primaryProject: "Competitive Coding Tracker" },
  { memberId: "M004", name: "Meena Iyer", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-05-05", attendanceRate: 65, taskCompletionRate: 62, projectParticipationRate: 20, workshopParticipationRate: 53, contributionCount: 2, engagementScore: 54.8, archetype: "At Risk", primaryProjectId: "P003", primaryProject: "Club Automation Bot" },
  { memberId: "M005", name: "Rahul Reddy", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-06-20", attendanceRate: 55, taskCompletionRate: 68, projectParticipationRate: 72, workshopParticipationRate: 56, contributionCount: 11, engagementScore: 67.2, archetype: "Silent Contributor", primaryProjectId: "P003", primaryProject: "Club Automation Bot" },
  { memberId: "M006", name: "Divya Das", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-06-19", attendanceRate: 92, taskCompletionRate: 97, projectParticipationRate: 88, workshopParticipationRate: 52, contributionCount: 11, engagementScore: 86.6, archetype: "Core Member", primaryProjectId: "P003", primaryProject: "Club Automation Bot" },
  { memberId: "M007", name: "Naveen Nair", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-04-04", attendanceRate: 82, taskCompletionRate: 76, projectParticipationRate: 91, workshopParticipationRate: 64, contributionCount: 6, engagementScore: 78.1, archetype: "Builder", primaryProjectId: "P001", primaryProject: "DSA Sprint" },
  { memberId: "M008", name: "Keerthi Menon", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-04-22", attendanceRate: 73, taskCompletionRate: 69, projectParticipationRate: 68, workshopParticipationRate: 57, contributionCount: 4, engagementScore: 68.9, archetype: "Emerging", primaryProjectId: "P003", primaryProject: "Club Automation Bot" },
  { memberId: "M009", name: "Vishal Krishnan", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-03-15", attendanceRate: 62, taskCompletionRate: 64, projectParticipationRate: 24, workshopParticipationRate: 64, contributionCount: 5, engagementScore: 54.3, archetype: "At Risk", primaryProjectId: "P002", primaryProject: "Competitive Coding Tracker" },
  { memberId: "M010", name: "Ananya Mohan", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-01-08", attendanceRate: 53, taskCompletionRate: 85, projectParticipationRate: 92, workshopParticipationRate: 92, contributionCount: 12, engagementScore: 77.3, archetype: "Silent Contributor", primaryProjectId: "P003", primaryProject: "Club Automation Bot" },
  { memberId: "M011", name: "Sanjay Kumar", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-06-07", attendanceRate: 92, taskCompletionRate: 95, projectParticipationRate: 97, workshopParticipationRate: 81, contributionCount: 10, engagementScore: 87.0, archetype: "Core Member", primaryProjectId: "P002", primaryProject: "Competitive Coding Tracker" },
  { memberId: "M012", name: "Harini Raj", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-03-08", attendanceRate: 95, taskCompletionRate: 87, projectParticipationRate: 90, workshopParticipationRate: 87, contributionCount: 8, engagementScore: 83.7, archetype: "Builder", primaryProjectId: "P003", primaryProject: "Club Automation Bot" },
  { memberId: "M013", name: "Adithya Sharma", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-06-08", attendanceRate: 82, taskCompletionRate: 72, projectParticipationRate: 61, workshopParticipationRate: 48, contributionCount: 7, engagementScore: 73.7, archetype: "Emerging", primaryProjectId: "P004", primaryProject: "Tech Quiz Engine" },
  { memberId: "M014", name: "Nithya Iyer", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-03-22", attendanceRate: 56, taskCompletionRate: 50, projectParticipationRate: 25, workshopParticipationRate: 67, contributionCount: 1, engagementScore: 45.7, archetype: "At Risk", primaryProjectId: "P002", primaryProject: "Competitive Coding Tracker" },
  { memberId: "M015", name: "Rohit Reddy", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-01-22", attendanceRate: 64, taskCompletionRate: 67, projectParticipationRate: 82, workshopParticipationRate: 86, contributionCount: 11, engagementScore: 75.8, archetype: "Silent Contributor", primaryProjectId: "P003", primaryProject: "Club Automation Bot" },
  { memberId: "M016", name: "Swetha Das", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-05-14", attendanceRate: 93, taskCompletionRate: 100, projectParticipationRate: 93, workshopParticipationRate: 50, contributionCount: 14, engagementScore: 93.0, archetype: "Core Member", primaryProjectId: "P001", primaryProject: "DSA Sprint" },
  { memberId: "M017", name: "Akash Nair", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-02-21", attendanceRate: 94, taskCompletionRate: 75, projectParticipationRate: 93, workshopParticipationRate: 59, contributionCount: 10, engagementScore: 84.0, archetype: "Builder", primaryProjectId: "P002", primaryProject: "Competitive Coding Tracker" },
  { memberId: "M018", name: "Lavanya Menon", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-01-20", attendanceRate: 81, taskCompletionRate: 74, projectParticipationRate: 57, workshopParticipationRate: 60, contributionCount: 4, engagementScore: 70.0, archetype: "Emerging", primaryProjectId: "P002", primaryProject: "Competitive Coding Tracker" },
  { memberId: "M019", name: "Surya Krishnan", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-01-08", attendanceRate: 55, taskCompletionRate: 35, projectParticipationRate: 27, workshopParticipationRate: 96, contributionCount: 3, engagementScore: 46.1, archetype: "At Risk", primaryProjectId: "P002", primaryProject: "Competitive Coding Tracker" },
  { memberId: "M020", name: "Aishwarya Mohan", domainId: "tech", domain: "Tech", role: "Member", joinDate: "2026-03-05", attendanceRate: 63, taskCompletionRate: 67, projectParticipationRate: 72, workshopParticipationRate: 82, contributionCount: 13, engagementScore: 75.1, archetype: "Silent Contributor", primaryProjectId: "P001", primaryProject: "DSA Sprint" },

  // Web Dev
  { memberId: "M021", name: "Arun Raj", domainId: "web-dev", domain: "Web Dev", role: "Chief", joinDate: "2026-04-18", attendanceRate: 99, taskCompletionRate: 98, projectParticipationRate: 90, workshopParticipationRate: 88, contributionCount: 10, engagementScore: 93.8, archetype: "Core Member", primaryProjectId: "P008", primaryProject: "Project Showcase" },
  { memberId: "M022", name: "Priya Sharma", domainId: "web-dev", domain: "Web Dev", role: "Lead", joinDate: "2026-08-04", attendanceRate: 86, taskCompletionRate: 84, projectParticipationRate: 82, workshopParticipationRate: 55, contributionCount: 10, engagementScore: 83.5, archetype: "Builder", primaryProjectId: "P008", primaryProject: "Project Showcase" },
  { memberId: "M023", name: "Kavin Iyer", domainId: "web-dev", domain: "Web Dev", role: "Co-Lead", joinDate: "2026-04-01", attendanceRate: 72, taskCompletionRate: 57, projectParticipationRate: 66, workshopParticipationRate: 44, contributionCount: 3, engagementScore: 66.8, archetype: "Emerging", primaryProjectId: "P006", primaryProject: "Event Registration Portal" },
  { memberId: "M024", name: "Meena Reddy", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-06-03", attendanceRate: 62, taskCompletionRate: 55, projectParticipationRate: 23, workshopParticipationRate: 72, contributionCount: 2, engagementScore: 48.2, archetype: "At Risk", primaryProjectId: "P005", primaryProject: "Club Website" },
  { memberId: "M025", name: "Rahul Das", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-08-08", attendanceRate: 52, taskCompletionRate: 73, projectParticipationRate: 91, workshopParticipationRate: 90, contributionCount: 11, engagementScore: 72.8, archetype: "Silent Contributor", primaryProjectId: "P006", primaryProject: "Event Registration Portal" },
  { memberId: "M026", name: "Divya Nair", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-06-14", attendanceRate: 99, taskCompletionRate: 96, projectParticipationRate: 91, workshopParticipationRate: 66, contributionCount: 8, engagementScore: 86.6, archetype: "Core Member", primaryProjectId: "P008", primaryProject: "Project Showcase" },
  { memberId: "M027", name: "Naveen Menon", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-07-24", attendanceRate: 94, taskCompletionRate: 76, projectParticipationRate: 91, workshopParticipationRate: 61, contributionCount: 10, engagementScore: 81.9, archetype: "Builder", primaryProjectId: "P005", primaryProject: "Club Website" },
  { memberId: "M028", name: "Keerthi Krishnan", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-03-14", attendanceRate: 68, taskCompletionRate: 62, projectParticipationRate: 57, workshopParticipationRate: 51, contributionCount: 4, engagementScore: 65.9, archetype: "Emerging", primaryProjectId: "P008", primaryProject: "Project Showcase" },
  { memberId: "M029", name: "Vishal Mohan", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-01-21", attendanceRate: 48, taskCompletionRate: 49, projectParticipationRate: 35, workshopParticipationRate: 74, contributionCount: 1, engagementScore: 49.6, archetype: "At Risk", primaryProjectId: "P005", primaryProject: "Club Website" },
  { memberId: "M030", name: "Ananya Kumar", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-08-16", attendanceRate: 45, taskCompletionRate: 67, projectParticipationRate: 94, workshopParticipationRate: 53, contributionCount: 9, engagementScore: 68.0, archetype: "Silent Contributor", primaryProjectId: "P008", primaryProject: "Project Showcase" },
  { memberId: "M031", name: "Sanjay Raj", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-05-15", attendanceRate: 98, taskCompletionRate: 90, projectParticipationRate: 90, workshopParticipationRate: 58, contributionCount: 11, engagementScore: 85.8, archetype: "Core Member", primaryProjectId: "P008", primaryProject: "Project Showcase" },
  { memberId: "M032", name: "Harini Sharma", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-04-10", attendanceRate: 93, taskCompletionRate: 92, projectParticipationRate: 91, workshopParticipationRate: 53, contributionCount: 10, engagementScore: 90.7, archetype: "Core Member", primaryProjectId: "P006", primaryProject: "Event Registration Portal" },
  { memberId: "M033", name: "Adithya Iyer", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-01-19", attendanceRate: 66, taskCompletionRate: 73, projectParticipationRate: 79, workshopParticipationRate: 70, contributionCount: 3, engagementScore: 68.9, archetype: "Builder", primaryProjectId: "P005", primaryProject: "Club Website" },
  { memberId: "M034", name: "Nithya Reddy", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-03-03", attendanceRate: 56, taskCompletionRate: 64, projectParticipationRate: 53, workshopParticipationRate: 78, contributionCount: 2, engagementScore: 54.8, archetype: "At Risk", primaryProjectId: "P005", primaryProject: "Club Website" },
  { memberId: "M035", name: "Rohit Das", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-01-20", attendanceRate: 47, taskCompletionRate: 86, projectParticipationRate: 77, workshopParticipationRate: 45, contributionCount: 11, engagementScore: 70.9, archetype: "Silent Contributor", primaryProjectId: "P006", primaryProject: "Event Registration Portal" },
  { memberId: "M036", name: "Swetha Nair", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-04-09", attendanceRate: 98, taskCompletionRate: 100, projectParticipationRate: 95, workshopParticipationRate: 65, contributionCount: 10, engagementScore: 91.1, archetype: "Core Member", primaryProjectId: "P007", primaryProject: "Member Dashboard" },
  { memberId: "M037", name: "Akash Menon", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-01-15", attendanceRate: 84, taskCompletionRate: 95, projectParticipationRate: 79, workshopParticipationRate: 79, contributionCount: 8, engagementScore: 83.0, archetype: "Builder", primaryProjectId: "P005", primaryProject: "Club Website" },
  { memberId: "M038", name: "Lavanya Krishnan", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-03-12", attendanceRate: 68, taskCompletionRate: 57, projectParticipationRate: 79, workshopParticipationRate: 96, contributionCount: 4, engagementScore: 68.7, archetype: "Builder", primaryProjectId: "P007", primaryProject: "Member Dashboard" },
  { memberId: "M039", name: "Surya Mohan", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-08-18", attendanceRate: 42, taskCompletionRate: 63, projectParticipationRate: 35, workshopParticipationRate: 85, contributionCount: 3, engagementScore: 51.2, archetype: "At Risk", primaryProjectId: "P006", primaryProject: "Event Registration Portal" },
  { memberId: "M040", name: "Aishwarya Kumar", domainId: "web-dev", domain: "Web Dev", role: "Member", joinDate: "2026-05-22", attendanceRate: 54, taskCompletionRate: 84, projectParticipationRate: 95, workshopParticipationRate: 46, contributionCount: 13, engagementScore: 82.1, archetype: "Silent Contributor", primaryProjectId: "P005", primaryProject: "Club Website" },

  // Design
  { memberId: "M041", name: "Arun Sharma", domainId: "design", domain: "Design", role: "Chief", joinDate: "2026-05-10", attendanceRate: 94, taskCompletionRate: 94, projectParticipationRate: 88, workshopParticipationRate: 78, contributionCount: 8, engagementScore: 90.0, archetype: "Core Member", primaryProjectId: "P010", primaryProject: "Event Branding Kit" },
  { memberId: "M042", name: "Priya Iyer", domainId: "design", domain: "Design", role: "Lead", joinDate: "2026-05-02", attendanceRate: 86, taskCompletionRate: 85, projectParticipationRate: 76, workshopParticipationRate: 45, contributionCount: 10, engagementScore: 81.2, archetype: "Builder", primaryProjectId: "P012", primaryProject: "Social Media Template Pack" },
  { memberId: "M043", name: "Kavin Reddy", domainId: "design", domain: "Design", role: "Co-Lead", joinDate: "2026-05-06", attendanceRate: 78, taskCompletionRate: 63, projectParticipationRate: 47, workshopParticipationRate: 87, contributionCount: 3, engagementScore: 63.2, archetype: "At Risk", primaryProjectId: "P010", primaryProject: "Event Branding Kit" },
  { memberId: "M044", name: "Meena Das", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-02-23", attendanceRate: 54, taskCompletionRate: 52, projectParticipationRate: 47, workshopParticipationRate: 97, contributionCount: 5, engagementScore: 51.9, archetype: "At Risk", primaryProjectId: "P009", primaryProject: "Club Design System" },
  { memberId: "M045", name: "Rahul Nair", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-07-05", attendanceRate: 49, taskCompletionRate: 82, projectParticipationRate: 71, workshopParticipationRate: 42, contributionCount: 10, engagementScore: 74.0, archetype: "Silent Contributor", primaryProjectId: "P010", primaryProject: "Event Branding Kit" },
  { memberId: "M046", name: "Divya Menon", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-02-12", attendanceRate: 96, taskCompletionRate: 95, projectParticipationRate: 86, workshopParticipationRate: 89, contributionCount: 10, engagementScore: 87.6, archetype: "Core Member", primaryProjectId: "P010", primaryProject: "Event Branding Kit" },
  { memberId: "M047", name: "Naveen Krishnan", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-03-14", attendanceRate: 93, taskCompletionRate: 94, projectParticipationRate: 93, workshopParticipationRate: 41, contributionCount: 6, engagementScore: 85.1, archetype: "Core Member", primaryProjectId: "P010", primaryProject: "Event Branding Kit" },
  { memberId: "M048", name: "Keerthi Mohan", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-03-23", attendanceRate: 70, taskCompletionRate: 78, projectParticipationRate: 66, workshopParticipationRate: 46, contributionCount: 6, engagementScore: 70.0, archetype: "Learner", primaryProjectId: "P011", primaryProject: "Dashboard UX" },
  { memberId: "M049", name: "Vishal Kumar", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-08-12", attendanceRate: 52, taskCompletionRate: 62, projectParticipationRate: 22, workshopParticipationRate: 59, contributionCount: 4, engagementScore: 50.9, archetype: "At Risk", primaryProjectId: "P010", primaryProject: "Event Branding Kit" },
  { memberId: "M050", name: "Ananya Raj", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-06-09", attendanceRate: 52, taskCompletionRate: 72, projectParticipationRate: 70, workshopParticipationRate: 95, contributionCount: 13, engagementScore: 69.4, archetype: "Silent Contributor", primaryProjectId: "P012", primaryProject: "Social Media Template Pack" },
  { memberId: "M051", name: "Sanjay Sharma", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-06-01", attendanceRate: 93, taskCompletionRate: 94, projectParticipationRate: 96, workshopParticipationRate: 47, contributionCount: 13, engagementScore: 94.4, archetype: "Core Member", primaryProjectId: "P012", primaryProject: "Social Media Template Pack" },
  { memberId: "M052", name: "Harini Iyer", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-07-12", attendanceRate: 88, taskCompletionRate: 80, projectParticipationRate: 88, workshopParticipationRate: 86, contributionCount: 7, engagementScore: 77.6, archetype: "Builder", primaryProjectId: "P009", primaryProject: "Club Design System" },
  { memberId: "M053", name: "Adithya Reddy", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-05-02", attendanceRate: 75, taskCompletionRate: 68, projectParticipationRate: 77, workshopParticipationRate: 85, contributionCount: 3, engagementScore: 70.3, archetype: "Builder", primaryProjectId: "P010", primaryProject: "Event Branding Kit" },
  { memberId: "M054", name: "Nithya Das", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-07-03", attendanceRate: 53, taskCompletionRate: 35, projectParticipationRate: 53, workshopParticipationRate: 100, contributionCount: 5, engagementScore: 51.0, archetype: "At Risk", primaryProjectId: "P011", primaryProject: "Dashboard UX" },
  { memberId: "M055", name: "Rohit Nair", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-05-22", attendanceRate: 66, taskCompletionRate: 75, projectParticipationRate: 89, workshopParticipationRate: 66, contributionCount: 10, engagementScore: 74.5, archetype: "Silent Contributor", primaryProjectId: "P011", primaryProject: "Dashboard UX" },
  { memberId: "M056", name: "Swetha Menon", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-07-22", attendanceRate: 97, taskCompletionRate: 96, projectParticipationRate: 94, workshopParticipationRate: 100, contributionCount: 12, engagementScore: 90.2, archetype: "Core Member", primaryProjectId: "P010", primaryProject: "Event Branding Kit" },
  { memberId: "M057", name: "Akash Krishnan", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-01-10", attendanceRate: 92, taskCompletionRate: 80, projectParticipationRate: 89, workshopParticipationRate: 58, contributionCount: 9, engagementScore: 83.8, archetype: "Builder", primaryProjectId: "P012", primaryProject: "Social Media Template Pack" },
  { memberId: "M058", name: "Lavanya Mohan", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-04-17", attendanceRate: 71, taskCompletionRate: 68, projectParticipationRate: 65, workshopParticipationRate: 70, contributionCount: 6, engagementScore: 70.2, archetype: "Emerging", primaryProjectId: "P012", primaryProject: "Social Media Template Pack" },
  { memberId: "M059", name: "Surya Kumar", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-02-25", attendanceRate: 65, taskCompletionRate: 63, projectParticipationRate: 30, workshopParticipationRate: 55, contributionCount: 1, engagementScore: 54.4, archetype: "At Risk", primaryProjectId: "P011", primaryProject: "Dashboard UX" },
  { memberId: "M060", name: "Aishwarya Raj", domainId: "design", domain: "Design", role: "Member", joinDate: "2026-01-08", attendanceRate: 66, taskCompletionRate: 74, projectParticipationRate: 77, workshopParticipationRate: 70, contributionCount: 9, engagementScore: 71.4, archetype: "Silent Contributor", primaryProjectId: "P009", primaryProject: "Club Design System" },

  // PR
  { memberId: "M061", name: "Arun Iyer", domainId: "pr", domain: "PR", role: "Chief", joinDate: "2026-08-13", attendanceRate: 93, taskCompletionRate: 97, projectParticipationRate: 98, workshopParticipationRate: 55, contributionCount: 13, engagementScore: 91.5, archetype: "Core Member", primaryProjectId: "P016", primaryProject: "Event Sponsorship" },
  { memberId: "M062", name: "Priya Reddy", domainId: "pr", domain: "PR", role: "Lead", joinDate: "2026-04-06", attendanceRate: 84, taskCompletionRate: 95, projectParticipationRate: 92, workshopParticipationRate: 91, contributionCount: 5, engagementScore: 80.4, archetype: "Builder", primaryProjectId: "P016", primaryProject: "Event Sponsorship" },
  { memberId: "M063", name: "Kavin Das", domainId: "pr", domain: "PR", role: "Co-Lead", joinDate: "2026-08-05", attendanceRate: 81, taskCompletionRate: 69, projectParticipationRate: 48, workshopParticipationRate: 91, contributionCount: 7, engagementScore: 67.7, archetype: "Emerging", primaryProjectId: "P013", primaryProject: "Campus Outreach Campaign" },
  { memberId: "M064", name: "Meena Nair", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-07-18", attendanceRate: 54, taskCompletionRate: 56, projectParticipationRate: 53, workshopParticipationRate: 68, contributionCount: 5, engagementScore: 58.1, archetype: "At Risk", primaryProjectId: "P016", primaryProject: "Event Sponsorship" },
  { memberId: "M065", name: "Rahul Menon", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-05-25", attendanceRate: 50, taskCompletionRate: 88, projectParticipationRate: 85, workshopParticipationRate: 89, contributionCount: 11, engagementScore: 75.5, archetype: "Silent Contributor", primaryProjectId: "P014", primaryProject: "Industry Partnership Drive" },
  { memberId: "M066", name: "Divya Krishnan", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-05-08", attendanceRate: 100, taskCompletionRate: 97, projectParticipationRate: 92, workshopParticipationRate: 57, contributionCount: 10, engagementScore: 93.2, archetype: "Core Member", primaryProjectId: "P013", primaryProject: "Campus Outreach Campaign" },
  { memberId: "M067", name: "Naveen Mohan", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-04-13", attendanceRate: 90, taskCompletionRate: 85, projectParticipationRate: 87, workshopParticipationRate: 84, contributionCount: 5, engagementScore: 78.8, archetype: "Builder", primaryProjectId: "P014", primaryProject: "Industry Partnership Drive" },
  { memberId: "M068", name: "Keerthi Kumar", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-06-18", attendanceRate: 69, taskCompletionRate: 77, projectParticipationRate: 58, workshopParticipationRate: 69, contributionCount: 3, engagementScore: 67.7, archetype: "Learner", primaryProjectId: "P016", primaryProject: "Event Sponsorship" },
  { memberId: "M069", name: "Vishal Raj", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-07-16", attendanceRate: 53, taskCompletionRate: 36, projectParticipationRate: 33, workshopParticipationRate: 40, contributionCount: 4, engagementScore: 48.9, archetype: "At Risk", primaryProjectId: "P013", primaryProject: "Campus Outreach Campaign" },
  { memberId: "M070", name: "Ananya Sharma", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-08-08", attendanceRate: 56, taskCompletionRate: 74, projectParticipationRate: 94, workshopParticipationRate: 57, contributionCount: 11, engagementScore: 77.3, archetype: "Silent Contributor", primaryProjectId: "P014", primaryProject: "Industry Partnership Drive" },
  { memberId: "M071", name: "Sanjay Iyer", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-03-15", attendanceRate: 98, taskCompletionRate: 97, projectParticipationRate: 85, workshopParticipationRate: 98, contributionCount: 11, engagementScore: 90.8, archetype: "Core Member", primaryProjectId: "P016", primaryProject: "Event Sponsorship" },
  { memberId: "M072", name: "Harini Reddy", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-02-21", attendanceRate: 84, taskCompletionRate: 94, projectParticipationRate: 87, workshopParticipationRate: 67, contributionCount: 5, engagementScore: 82.9, archetype: "Builder", primaryProjectId: "P013", primaryProject: "Campus Outreach Campaign" },
  { memberId: "M073", name: "Adithya Das", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-06-07", attendanceRate: 69, taskCompletionRate: 69, projectParticipationRate: 56, workshopParticipationRate: 69, contributionCount: 3, engagementScore: 63.3, archetype: "At Risk", primaryProjectId: "P016", primaryProject: "Event Sponsorship" },
  { memberId: "M074", name: "Nithya Nair", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-02-16", attendanceRate: 50, taskCompletionRate: 45, projectParticipationRate: 44, workshopParticipationRate: 41, contributionCount: 3, engagementScore: 52.1, archetype: "At Risk", primaryProjectId: "P015", primaryProject: "Member Recruitment Campaign" },
  { memberId: "M075", name: "Rohit Menon", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-01-25", attendanceRate: 68, taskCompletionRate: 82, projectParticipationRate: 71, workshopParticipationRate: 41, contributionCount: 10, engagementScore: 74.5, archetype: "Silent Contributor", primaryProjectId: "P013", primaryProject: "Campus Outreach Campaign" },
  { memberId: "M076", name: "Swetha Krishnan", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-03-16", attendanceRate: 95, taskCompletionRate: 93, projectParticipationRate: 85, workshopParticipationRate: 82, contributionCount: 12, engagementScore: 87.4, archetype: "Core Member", primaryProjectId: "P014", primaryProject: "Industry Partnership Drive" },
  { memberId: "M077", name: "Akash Mohan", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-03-20", attendanceRate: 83, taskCompletionRate: 93, projectParticipationRate: 76, workshopParticipationRate: 78, contributionCount: 8, engagementScore: 80.8, archetype: "Builder", primaryProjectId: "P015", primaryProject: "Member Recruitment Campaign" },
  { memberId: "M078", name: "Lavanya Kumar", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-05-19", attendanceRate: 68, taskCompletionRate: 79, projectParticipationRate: 55, workshopParticipationRate: 83, contributionCount: 5, engagementScore: 65.0, archetype: "Learner", primaryProjectId: "P013", primaryProject: "Campus Outreach Campaign" },
  { memberId: "M079", name: "Surya Raj", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-05-22", attendanceRate: 52, taskCompletionRate: 47, projectParticipationRate: 32, workshopParticipationRate: 78, contributionCount: 1, engagementScore: 47.0, archetype: "At Risk", primaryProjectId: "P013", primaryProject: "Campus Outreach Campaign" },
  { memberId: "M080", name: "Aishwarya Sharma", domainId: "pr", domain: "PR", role: "Member", joinDate: "2026-06-03", attendanceRate: 48, taskCompletionRate: 90, projectParticipationRate: 88, workshopParticipationRate: 72, contributionCount: 8, engagementScore: 74.9, archetype: "Silent Contributor", primaryProjectId: "P016", primaryProject: "Event Sponsorship" },

  // Media
  { memberId: "M081", name: "Arun Reddy", domainId: "media", domain: "Media", role: "Chief", joinDate: "2026-07-12", attendanceRate: 97, taskCompletionRate: 90, projectParticipationRate: 98, workshopParticipationRate: 80, contributionCount: 14, engagementScore: 94.5, archetype: "Core Member", primaryProjectId: "P017", primaryProject: "Club Reels Series" },
  { memberId: "M082", name: "Priya Das", domainId: "media", domain: "Media", role: "Lead", joinDate: "2026-08-15", attendanceRate: 94, taskCompletionRate: 79, projectParticipationRate: 83, workshopParticipationRate: 67, contributionCount: 6, engagementScore: 83.2, archetype: "Builder", primaryProjectId: "P019", primaryProject: "Member Spotlight" },
  { memberId: "M083", name: "Kavin Nair", domainId: "media", domain: "Media", role: "Co-Lead", joinDate: "2026-04-25", attendanceRate: 73, taskCompletionRate: 65, projectParticipationRate: 60, workshopParticipationRate: 69, contributionCount: 3, engagementScore: 64.3, archetype: "At Risk", primaryProjectId: "P020", primaryProject: "Promo Video Campaign" },
  { memberId: "M084", name: "Meena Menon", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-06-06", attendanceRate: 58, taskCompletionRate: 54, projectParticipationRate: 44, workshopParticipationRate: 71, contributionCount: 3, engagementScore: 51.4, archetype: "At Risk", primaryProjectId: "P020", primaryProject: "Promo Video Campaign" },
  { memberId: "M085", name: "Rahul Krishnan", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-05-18", attendanceRate: 51, taskCompletionRate: 76, projectParticipationRate: 95, workshopParticipationRate: 40, contributionCount: 10, engagementScore: 75.0, archetype: "Silent Contributor", primaryProjectId: "P019", primaryProject: "Member Spotlight" },
  { memberId: "M086", name: "Divya Mohan", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-04-23", attendanceRate: 100, taskCompletionRate: 93, projectParticipationRate: 87, workshopParticipationRate: 70, contributionCount: 9, engagementScore: 90.1, archetype: "Core Member", primaryProjectId: "P020", primaryProject: "Promo Video Campaign" },
  { memberId: "M087", name: "Naveen Kumar", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-04-13", attendanceRate: 95, taskCompletionRate: 89, projectParticipationRate: 95, workshopParticipationRate: 84, contributionCount: 5, engagementScore: 82.0, archetype: "Builder", primaryProjectId: "P019", primaryProject: "Member Spotlight" },
  { memberId: "M088", name: "Keerthi Raj", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-07-24", attendanceRate: 72, taskCompletionRate: 64, projectParticipationRate: 68, workshopParticipationRate: 75, contributionCount: 6, engagementScore: 71.4, archetype: "Emerging", primaryProjectId: "P019", primaryProject: "Member Spotlight" },
  { memberId: "M089", name: "Vishal Sharma", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-04-04", attendanceRate: 50, taskCompletionRate: 46, projectParticipationRate: 49, workshopParticipationRate: 86, contributionCount: 3, engagementScore: 52.0, archetype: "At Risk", primaryProjectId: "P019", primaryProject: "Member Spotlight" },
  { memberId: "M090", name: "Ananya Iyer", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-04-07", attendanceRate: 51, taskCompletionRate: 75, projectParticipationRate: 73, workshopParticipationRate: 87, contributionCount: 13, engagementScore: 74.9, archetype: "Silent Contributor", primaryProjectId: "P018", primaryProject: "Event Coverage" },
  { memberId: "M091", name: "Sanjay Reddy", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-04-12", attendanceRate: 99, taskCompletionRate: 94, projectParticipationRate: 94, workshopParticipationRate: 51, contributionCount: 8, engagementScore: 87.9, archetype: "Core Member", primaryProjectId: "P019", primaryProject: "Member Spotlight" },
  { memberId: "M092", name: "Harini Das", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-01-02", attendanceRate: 89, taskCompletionRate: 75, projectParticipationRate: 92, workshopParticipationRate: 75, contributionCount: 9, engagementScore: 80.2, archetype: "Builder", primaryProjectId: "P019", primaryProject: "Member Spotlight" },
  { memberId: "M093", name: "Adithya Nair", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-05-16", attendanceRate: 74, taskCompletionRate: 77, projectParticipationRate: 53, workshopParticipationRate: 70, contributionCount: 6, engagementScore: 66.4, archetype: "Learner", primaryProjectId: "P017", primaryProject: "Club Reels Series" },
  { memberId: "M094", name: "Nithya Menon", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-02-03", attendanceRate: 54, taskCompletionRate: 45, projectParticipationRate: 31, workshopParticipationRate: 65, contributionCount: 1, engagementScore: 47.0, archetype: "At Risk", primaryProjectId: "P020", primaryProject: "Promo Video Campaign" },
  { memberId: "M095", name: "Rohit Krishnan", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-03-19", attendanceRate: 60, taskCompletionRate: 67, projectParticipationRate: 88, workshopParticipationRate: 100, contributionCount: 13, engagementScore: 72.0, archetype: "Silent Contributor", primaryProjectId: "P018", primaryProject: "Event Coverage" },
  { memberId: "M096", name: "Swetha Mohan", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-04-25", attendanceRate: 96, taskCompletionRate: 91, projectParticipationRate: 92, workshopParticipationRate: 73, contributionCount: 8, engagementScore: 90.6, archetype: "Core Member", primaryProjectId: "P020", primaryProject: "Promo Video Campaign" },
  { memberId: "M097", name: "Akash Kumar", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-01-20", attendanceRate: 92, taskCompletionRate: 89, projectParticipationRate: 84, workshopParticipationRate: 87, contributionCount: 7, engagementScore: 85.0, archetype: "Core Member", primaryProjectId: "P019", primaryProject: "Member Spotlight" },
  { memberId: "M098", name: "Lavanya Raj", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-03-08", attendanceRate: 68, taskCompletionRate: 79, projectParticipationRate: 58, workshopParticipationRate: 51, contributionCount: 4, engagementScore: 66.8, archetype: "Learner", primaryProjectId: "P017", primaryProject: "Club Reels Series" },
  { memberId: "M099", name: "Surya Sharma", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-08-10", attendanceRate: 57, taskCompletionRate: 37, projectParticipationRate: 30, workshopParticipationRate: 42, contributionCount: 1, engagementScore: 47.5, archetype: "At Risk", primaryProjectId: "P020", primaryProject: "Promo Video Campaign" },
  { memberId: "M100", name: "Aishwarya Iyer", domainId: "media", domain: "Media", role: "Member", joinDate: "2026-04-09", attendanceRate: 52, taskCompletionRate: 74, projectParticipationRate: 92, workshopParticipationRate: 90, contributionCount: 10, engagementScore: 75.7, archetype: "Silent Contributor", primaryProjectId: "P017", primaryProject: "Club Reels Series" },

  // Research & Development
  { memberId: "M101", name: "Arun Das", domainId: "rnd", domain: "Research & Development", role: "Chief", joinDate: "2026-05-05", attendanceRate: 95, taskCompletionRate: 96, projectParticipationRate: 88, workshopParticipationRate: 44, contributionCount: 12, engagementScore: 89.7, archetype: "Core Member", primaryProjectId: "P022", primaryProject: "AI Club Assistant" },
  { memberId: "M102", name: "Priya Nair", domainId: "rnd", domain: "Research & Development", role: "Lead", joinDate: "2026-02-15", attendanceRate: 81, taskCompletionRate: 80, projectParticipationRate: 95, workshopParticipationRate: 84, contributionCount: 7, engagementScore: 80.4, archetype: "Builder", primaryProjectId: "P024", primaryProject: "Innovation Prototype" },
  { memberId: "M103", name: "Kavin Menon", domainId: "rnd", domain: "Research & Development", role: "Co-Lead", joinDate: "2026-08-03", attendanceRate: 74, taskCompletionRate: 77, projectParticipationRate: 70, workshopParticipationRate: 78, contributionCount: 5, engagementScore: 74.2, archetype: "Learner", primaryProjectId: "P024", primaryProject: "Innovation Prototype" },
  { memberId: "M104", name: "Meena Krishnan", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-02-08", attendanceRate: 41, taskCompletionRate: 63, projectParticipationRate: 47, workshopParticipationRate: 83, contributionCount: 3, engagementScore: 53.0, archetype: "At Risk", primaryProjectId: "P021", primaryProject: "Engagement Analytics Study" },
  { memberId: "M105", name: "Rahul Mohan", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-03-16", attendanceRate: 63, taskCompletionRate: 83, projectParticipationRate: 70, workshopParticipationRate: 73, contributionCount: 13, engagementScore: 75.9, archetype: "Silent Contributor", primaryProjectId: "P021", primaryProject: "Engagement Analytics Study" },
  { memberId: "M106", name: "Divya Kumar", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-02-16", attendanceRate: 99, taskCompletionRate: 94, projectParticipationRate: 90, workshopParticipationRate: 62, contributionCount: 12, engagementScore: 93.2, archetype: "Core Member", primaryProjectId: "P024", primaryProject: "Innovation Prototype" },
  { memberId: "M107", name: "Naveen Raj", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-06-14", attendanceRate: 93, taskCompletionRate: 85, projectParticipationRate: 80, workshopParticipationRate: 84, contributionCount: 10, engagementScore: 81.7, archetype: "Builder", primaryProjectId: "P022", primaryProject: "AI Club Assistant" },
  { memberId: "M108", name: "Keerthi Sharma", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-02-11", attendanceRate: 80, taskCompletionRate: 64, projectParticipationRate: 70, workshopParticipationRate: 56, contributionCount: 7, engagementScore: 68.0, archetype: "Emerging", primaryProjectId: "P024", primaryProject: "Innovation Prototype" },
  { memberId: "M109", name: "Vishal Iyer", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-07-02", attendanceRate: 50, taskCompletionRate: 38, projectParticipationRate: 45, workshopParticipationRate: 52, contributionCount: 5, engagementScore: 47.0, archetype: "At Risk", primaryProjectId: "P024", primaryProject: "Innovation Prototype" },
  { memberId: "M110", name: "Ananya Reddy", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-04-09", attendanceRate: 61, taskCompletionRate: 76, projectParticipationRate: 89, workshopParticipationRate: 75, contributionCount: 11, engagementScore: 78.4, archetype: "Silent Contributor", primaryProjectId: "P021", primaryProject: "Engagement Analytics Study" },
  { memberId: "M111", name: "Sanjay Das", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-01-21", attendanceRate: 94, taskCompletionRate: 94, projectParticipationRate: 99, workshopParticipationRate: 78, contributionCount: 13, engagementScore: 95.0, archetype: "Core Member", primaryProjectId: "P021", primaryProject: "Engagement Analytics Study" },
  { memberId: "M112", name: "Harini Nair", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-02-08", attendanceRate: 87, taskCompletionRate: 80, projectParticipationRate: 79, workshopParticipationRate: 93, contributionCount: 9, engagementScore: 76.8, archetype: "Builder", primaryProjectId: "P024", primaryProject: "Innovation Prototype" },
  { memberId: "M113", name: "Adithya Menon", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-05-14", attendanceRate: 68, taskCompletionRate: 69, projectParticipationRate: 52, workshopParticipationRate: 93, contributionCount: 4, engagementScore: 66.0, archetype: "Emerging", primaryProjectId: "P023", primaryProject: "Member Retention Study" },
  { memberId: "M114", name: "Nithya Krishnan", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-07-07", attendanceRate: 55, taskCompletionRate: 50, projectParticipationRate: 35, workshopParticipationRate: 98, contributionCount: 4, engagementScore: 55.5, archetype: "At Risk", primaryProjectId: "P022", primaryProject: "AI Club Assistant" },
  { memberId: "M115", name: "Rohit Mohan", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-07-11", attendanceRate: 64, taskCompletionRate: 81, projectParticipationRate: 93, workshopParticipationRate: 99, contributionCount: 9, engagementScore: 74.9, archetype: "Silent Contributor", primaryProjectId: "P023", primaryProject: "Member Retention Study" },
  { memberId: "M116", name: "Swetha Kumar", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-03-15", attendanceRate: 100, taskCompletionRate: 94, projectParticipationRate: 85, workshopParticipationRate: 74, contributionCount: 10, engagementScore: 89.3, archetype: "Core Member", primaryProjectId: "P024", primaryProject: "Innovation Prototype" },
  { memberId: "M117", name: "Akash Raj", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-08-11", attendanceRate: 95, taskCompletionRate: 86, projectParticipationRate: 80, workshopParticipationRate: 95, contributionCount: 9, engagementScore: 87.2, archetype: "Core Member", primaryProjectId: "P024", primaryProject: "Innovation Prototype" },
  { memberId: "M118", name: "Lavanya Sharma", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-07-02", attendanceRate: 71, taskCompletionRate: 77, projectParticipationRate: 60, workshopParticipationRate: 60, contributionCount: 7, engagementScore: 71.4, archetype: "Learner", primaryProjectId: "P022", primaryProject: "AI Club Assistant" },
  { memberId: "M119", name: "Surya Iyer", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-01-05", attendanceRate: 63, taskCompletionRate: 50, projectParticipationRate: 44, workshopParticipationRate: 72, contributionCount: 4, engagementScore: 54.0, archetype: "At Risk", primaryProjectId: "P024", primaryProject: "Innovation Prototype" },
  { memberId: "M120", name: "Aishwarya Reddy", domainId: "rnd", domain: "Research & Development", role: "Member", joinDate: "2026-01-24", attendanceRate: 63, taskCompletionRate: 75, projectParticipationRate: 73, workshopParticipationRate: 49, contributionCount: 11, engagementScore: 71.1, archetype: "Silent Contributor", primaryProjectId: "P024", primaryProject: "Innovation Prototype" }
];

// Enrich with email & active status
members.forEach(m => {
  const clean = m.name.toLowerCase().replace(/\s+/g, '.');
  m.email = `${clean}@clubpulse.edu`;
  m.active = true;
});

// 5. Projects (24 records)
const projects = [
  { projectId: "P001", name: "DSA Sprint", domainId: "tech", domain: "Tech", status: "Planning", startDate: "2026-06-18", members: ["M005", "M003", "M016", "M009", "M011", "M010", "M012", "M007"], milestonesCompleted: 4, totalMilestones: 5, health: 82, description: "High-velocity data structure sprints and dynamic programming challenges." },
  { projectId: "P002", name: "Competitive Coding Tracker", domainId: "tech", domain: "Tech", status: "Completed", startDate: "2026-04-04", members: ["M018", "M002", "M003", "M008", "M010", "M004", "M012", "M019"], milestonesCompleted: 4, totalMilestones: 5, health: 72, description: "Automated aggregation bot for LeetCode & Codeforces rating progressions." },
  { projectId: "P003", name: "Club Automation Bot", domainId: "tech", domain: "Tech", status: "Completed", startDate: "2026-05-08", members: ["M001", "M002", "M011", "M019", "M010", "M006", "M015"], milestonesCompleted: 5, totalMilestones: 5, health: 88, description: "Discord & Slack event reminders, verification queues and webhook handlers." },
  { projectId: "P004", name: "Tech Quiz Engine", domainId: "tech", domain: "Tech", status: "Active", startDate: "2026-05-15", members: ["M006", "M020", "M019", "M003", "M013", "M010", "M011", "M004", "M008"], milestonesCompleted: 3, totalMilestones: 5, health: 91, description: "Real-time websocket competitive technical quiz platform for club events." },
  
  { projectId: "P005", name: "Club Website", domainId: "web-dev", domain: "Web Dev", status: "Active", startDate: "2026-07-09", members: ["M021", "M035", "M030", "M026", "M023", "M028", "M037"], milestonesCompleted: 4, totalMilestones: 5, health: 81, description: "Official club public portal with event registrations and showcase galleries." },
  { projectId: "P006", name: "Event Registration Portal", domainId: "web-dev", domain: "Web Dev", status: "Active", startDate: "2026-08-10", members: ["M033", "M036", "M024", "M028", "M040", "M030"], milestonesCompleted: 3, totalMilestones: 5, health: 63, description: "Ticketing, QR check-in, and attendee badge generation suite." },
  { projectId: "P007", name: "Member Dashboard", domainId: "web-dev", domain: "Web Dev", status: "Active", startDate: "2026-05-07", members: ["M029", "M021", "M022", "M036", "M030", "M033", "M035", "M024"], milestonesCompleted: 5, totalMilestones: 5, health: 78, description: "Internal club participation dashboard and personal learning analytics." },
  { projectId: "P008", name: "Project Showcase", domainId: "web-dev", domain: "Web Dev", status: "Active", startDate: "2026-05-03", members: ["M024", "M022", "M030", "M035", "M039", "M038"], milestonesCompleted: 3, totalMilestones: 5, health: 82, description: "Interactive interactive portfolio for all club project demos and live links." },
  
  { projectId: "P009", name: "Club Design System", domainId: "design", domain: "Design", status: "Completed", startDate: "2026-06-11", members: ["M046", "M047", "M045", "M052", "M049", "M054", "M043", "M058"], milestonesCompleted: 1, totalMilestones: 5, health: 91, description: "Tokens, typography hierarchies, and Figma component libraries for all club brands." },
  { projectId: "P010", name: "Event Branding Kit", domainId: "design", domain: "Design", status: "Completed", startDate: "2026-04-09", members: ["M045", "M048", "M053", "M052", "M043"], milestonesCompleted: 5, totalMilestones: 5, health: 69, description: "Posters, social banners, standees, and attendee badge visual design assets." },
  { projectId: "P011", name: "Dashboard UX", domainId: "design", domain: "Design", status: "Planning", startDate: "2026-08-18", members: ["M052", "M049", "M053", "M060", "M044", "M051", "M056", "M048"], milestonesCompleted: 3, totalMilestones: 5, health: 76, description: "User journey wireframes, usability test protocols, and high-fidelity prototypes." },
  { projectId: "P012", name: "Social Media Template Pack", domainId: "design", domain: "Design", status: "Planning", startDate: "2026-04-10", members: ["M055", "M050", "M054", "M044", "M045"], milestonesCompleted: 4, totalMilestones: 5, health: 69, description: "Instagram carousel kits, LinkedIn story packs, and promo post variants." },
  
  { projectId: "P013", name: "Campus Outreach Campaign", domainId: "pr", domain: "PR", status: "Active", startDate: "2026-08-14", members: ["M068", "M078", "M065", "M073", "M075"], milestonesCompleted: 5, totalMilestones: 5, health: 71, description: "Cross-department awareness drives and student engagement activations." },
  { projectId: "P014", name: "Industry Partnership Drive", domainId: "pr", domain: "PR", status: "Completed", startDate: "2026-07-08", members: ["M064", "M076", "M074", "M069", "M062", "M072", "M066", "M080"], milestonesCompleted: 3, totalMilestones: 5, health: 68, description: "Corporate sponsorships, hackathon partners, and tech leader keynotes." },
  { projectId: "P015", name: "Member Recruitment Campaign", domainId: "pr", domain: "PR", status: "Completed", startDate: "2026-04-07", members: ["M078", "M072", "M062", "M073", "M069", "M064", "M080"], milestonesCompleted: 5, totalMilestones: 5, health: 63, description: "Freshman induction drives, orientation booths, and club recruitment pipelines." },
  { projectId: "P016", name: "Event Sponsorship", domainId: "pr", domain: "PR", status: "Active", startDate: "2026-08-07", members: ["M071", "M068", "M065", "M067", "M063"], milestonesCompleted: 2, totalMilestones: 5, health: 83, description: "Sponsorship deck curation, corporate negotiation, and fund collection." },
  
  { projectId: "P017", name: "Club Reels Series", domainId: "media", domain: "Media", status: "Active", startDate: "2026-05-04", members: ["M100", "M081", "M089", "M085", "M097", "M098"], milestonesCompleted: 1, totalMilestones: 5, health: 70, description: "Short-form tech explainers, member BTS stories, and workshop teaser reels." },
  { projectId: "P018", name: "Event Coverage", domainId: "media", domain: "Media", status: "Active", startDate: "2026-04-05", members: ["M092", "M088", "M091", "M081", "M086"], milestonesCompleted: 4, totalMilestones: 5, health: 95, description: "Live photography, keynote video recording, and post-event aftermovie production." },
  { projectId: "P019", name: "Member Spotlight", domainId: "media", domain: "Media", status: "Completed", startDate: "2026-08-08", members: ["M083", "M096", "M095", "M092", "M084"], milestonesCompleted: 5, totalMilestones: 5, health: 64, description: "Video feature series interviewing active club builders and domain leads." },
  { projectId: "P020", name: "Promo Video Campaign", domainId: "media", domain: "Media", status: "Planning", startDate: "2026-07-15", members: ["M090", "M095", "M081", "M082", "M096", "M094", "M087", "M099", "M091"], milestonesCompleted: 1, totalMilestones: 5, health: 67, description: "Annual club promotional film and domain recruitment teaser reels." },
  
  { projectId: "P021", name: "Engagement Analytics Study", domainId: "rnd", domain: "Research & Development", status: "Active", startDate: "2026-07-20", members: ["M120", "M105", "M103", "M119", "M109", "M110", "M111"], milestonesCompleted: 5, totalMilestones: 5, health: 80, description: "Empirical study on multi-modal member participation and dropout prediction factors." },
  { projectId: "P022", name: "AI Club Assistant", domainId: "rnd", domain: "Research & Development", status: "Completed", startDate: "2026-06-15", members: ["M117", "M114", "M104", "M118", "M107", "M116", "M108", "M120"], milestonesCompleted: 4, totalMilestones: 5, health: 88, description: "LLM agent tailored for club documentation Q&A, scheduling, and onboarding." },
  { projectId: "P023", name: "Member Retention Study", domainId: "rnd", domain: "Research & Development", status: "Active", startDate: "2026-07-03", members: ["M111", "M114", "M120", "M109", "M112"], milestonesCompleted: 1, totalMilestones: 5, health: 67, description: "Investigating cohort engagement decline across semesters and intervention tests." },
  { projectId: "P024", name: "Innovation Prototype", domainId: "rnd", domain: "Research & Development", status: "Active", startDate: "2026-04-14", members: ["M114", "M104", "M112", "M105", "M102"], milestonesCompleted: 3, totalMilestones: 5, health: 89, description: "Experimental hardware-software IoT club access monitoring system." }
];

// 6. Sessions (56 records)
const sessions = [
  { sessionId: "S001", domainId: "tech", domain: "Tech", sessionType: "Domain Online Meeting", date: "2026-08-17", time: "8:00 PM Online", topic: "Weekly Review", attendanceRate: 83 },
  { sessionId: "S002", domainId: "web-dev", domain: "Web Dev", sessionType: "Domain Online Meeting", date: "2026-08-18", time: "8:00 PM Online", topic: "Planning", attendanceRate: 84 },
  { sessionId: "S003", domainId: "design", domain: "Design", sessionType: "Domain Online Meeting", date: "2026-08-19", time: "7:00 PM Online", topic: "Project Review", attendanceRate: 71 },
  { sessionId: "S004", domainId: "pr", domain: "PR", sessionType: "Domain Online Meeting", date: "2026-08-20", time: "8:00 PM Online", topic: "Planning", attendanceRate: 97 },
  { sessionId: "S005", domainId: "media", domain: "Media", sessionType: "Domain Online Meeting", date: "2026-08-21", time: "7:30 PM Online", topic: "Task Discussion", attendanceRate: 74 },
  { sessionId: "S006", domainId: "rnd", domain: "Research & Development", sessionType: "Domain Online Meeting", date: "2026-08-22", time: "6:00 PM Online", topic: "Skill Session", attendanceRate: 79 },
  { sessionId: "S007", domainId: "all", domain: "All Domains", sessionType: "Wednesday Club Hour", date: "2026-08-19", time: "5:00 PM Offline", topic: "Club Review", attendanceRate: 81 },
  { sessionId: "S008", domainId: "tech", domain: "Tech", sessionType: "Domain Online Meeting", date: "2026-08-24", time: "8:00 PM Online", topic: "Planning", attendanceRate: 88 },
  { sessionId: "S009", domainId: "web-dev", domain: "Web Dev", sessionType: "Domain Online Meeting", date: "2026-08-25", time: "8:00 PM Online", topic: "Weekly Review", attendanceRate: 82 },
  { sessionId: "S010", domainId: "design", domain: "Design", sessionType: "Domain Online Meeting", date: "2026-08-26", time: "7:00 PM Online", topic: "Planning", attendanceRate: 79 },
  { sessionId: "S011", domainId: "pr", domain: "PR", sessionType: "Domain Online Meeting", date: "2026-08-27", time: "8:00 PM Online", topic: "Skill Session", attendanceRate: 66 },
  { sessionId: "S012", domainId: "media", domain: "Media", sessionType: "Domain Online Meeting", date: "2026-08-28", time: "7:30 PM Online", topic: "Planning", attendanceRate: 82 },
  { sessionId: "S013", domainId: "rnd", domain: "Research & Development", sessionType: "Domain Online Meeting", date: "2026-08-29", time: "6:00 PM Online", topic: "Weekly Review", attendanceRate: 76 },
  { sessionId: "S014", domainId: "all", domain: "All Domains", sessionType: "Wednesday Club Hour", date: "2026-08-26", time: "5:00 PM Offline", topic: "Team Building", attendanceRate: 92 },
  { sessionId: "S015", domainId: "tech", domain: "Tech", sessionType: "Domain Online Meeting", date: "2026-08-31", time: "8:00 PM Online", topic: "Project Review", attendanceRate: 86 },
  { sessionId: "S016", domainId: "web-dev", domain: "Web Dev", sessionType: "Domain Online Meeting", date: "2026-09-01", time: "8:00 PM Online", topic: "Project Review", attendanceRate: 65 },
  { sessionId: "S017", domainId: "design", domain: "Design", sessionType: "Domain Online Meeting", date: "2026-09-02", time: "7:00 PM Online", topic: "Task Discussion", attendanceRate: 74 },
  { sessionId: "S018", domainId: "pr", domain: "PR", sessionType: "Domain Online Meeting", date: "2026-09-03", time: "8:00 PM Online", topic: "Planning", attendanceRate: 90 },
  { sessionId: "S019", domainId: "media", domain: "Media", sessionType: "Domain Online Meeting", date: "2026-09-04", time: "7:30 PM Online", topic: "Weekly Review", attendanceRate: 74 },
  { sessionId: "S020", domainId: "rnd", domain: "Research & Development", sessionType: "Domain Online Meeting", date: "2026-09-05", time: "6:00 PM Online", topic: "Weekly Review", attendanceRate: 70 },
  { sessionId: "S021", domainId: "all", domain: "All Domains", sessionType: "Wednesday Club Hour", date: "2026-09-02", time: "5:00 PM Offline", topic: "Knowledge Sharing", attendanceRate: 76 },
  { sessionId: "S022", domainId: "tech", domain: "Tech", sessionType: "Domain Online Meeting", date: "2026-09-07", time: "8:00 PM Online", topic: "Skill Session", attendanceRate: 91 },
  { sessionId: "S023", domainId: "web-dev", domain: "Web Dev", sessionType: "Domain Online Meeting", date: "2026-09-08", time: "8:00 PM Online", topic: "Skill Session", attendanceRate: 86 },
  { sessionId: "S024", domainId: "design", domain: "Design", sessionType: "Domain Online Meeting", date: "2026-09-09", time: "7:00 PM Online", topic: "Task Discussion", attendanceRate: 88 },
  { sessionId: "S025", domainId: "pr", domain: "PR", sessionType: "Domain Online Meeting", date: "2026-09-10", time: "8:00 PM Online", topic: "Project Review", attendanceRate: 85 },
  { sessionId: "S026", domainId: "media", domain: "Media", sessionType: "Domain Online Meeting", date: "2026-09-11", time: "7:30 PM Online", topic: "Planning", attendanceRate: 70 },
  { sessionId: "S027", domainId: "rnd", domain: "Research & Development", sessionType: "Domain Online Meeting", date: "2026-09-12", time: "6:00 PM Online", topic: "Weekly Review", attendanceRate: 74 },
  { sessionId: "S028", domainId: "all", domain: "All Domains", sessionType: "Wednesday Club Hour", date: "2026-09-09", time: "5:00 PM Offline", topic: "Workshop", attendanceRate: 94 },
  { sessionId: "S029", domainId: "tech", domain: "Tech", sessionType: "Domain Online Meeting", date: "2026-09-14", time: "8:00 PM Online", topic: "Planning", attendanceRate: 68 },
  { sessionId: "S030", domainId: "web-dev", domain: "Web Dev", sessionType: "Domain Online Meeting", date: "2026-09-15", time: "8:00 PM Online", topic: "Weekly Review", attendanceRate: 82 },
  { sessionId: "S031", domainId: "design", domain: "Design", sessionType: "Domain Online Meeting", date: "2026-09-16", time: "7:00 PM Online", topic: "Skill Session", attendanceRate: 92 },
  { sessionId: "S032", domainId: "pr", domain: "PR", sessionType: "Domain Online Meeting", date: "2026-09-17", time: "8:00 PM Online", topic: "Skill Session", attendanceRate: 93 },
  { sessionId: "S033", domainId: "media", domain: "Media", sessionType: "Domain Online Meeting", date: "2026-09-18", time: "7:30 PM Online", topic: "Skill Session", attendanceRate: 82 },
  { sessionId: "S034", domainId: "rnd", domain: "Research & Development", sessionType: "Domain Online Meeting", date: "2026-09-19", time: "6:00 PM Online", topic: "Task Discussion", attendanceRate: 97 },
  { sessionId: "S035", domainId: "all", domain: "All Domains", sessionType: "Wednesday Club Hour", date: "2026-09-16", time: "5:00 PM Offline", topic: "Club Review", attendanceRate: 81 },
  { sessionId: "S036", domainId: "tech", domain: "Tech", sessionType: "Domain Online Meeting", date: "2026-09-21", time: "8:00 PM Online", topic: "Skill Session", attendanceRate: 72 },
  { sessionId: "S037", domainId: "web-dev", domain: "Web Dev", sessionType: "Domain Online Meeting", date: "2026-09-22", time: "8:00 PM Online", topic: "Project Review", attendanceRate: 96 },
  { sessionId: "S038", domainId: "design", domain: "Design", sessionType: "Domain Online Meeting", date: "2026-09-23", time: "7:00 PM Online", topic: "Planning", attendanceRate: 84 },
  { sessionId: "S039", domainId: "pr", domain: "PR", sessionType: "Domain Online Meeting", date: "2026-09-24", time: "8:00 PM Online", topic: "Weekly Review", attendanceRate: 79 },
  { sessionId: "S040", domainId: "media", domain: "Media", sessionType: "Domain Online Meeting", date: "2026-09-25", time: "7:30 PM Online", topic: "Skill Session", attendanceRate: 68 },
  { sessionId: "S041", domainId: "rnd", domain: "Research & Development", sessionType: "Domain Online Meeting", date: "2026-09-26", time: "6:00 PM Online", topic: "Weekly Review", attendanceRate: 78 },
  { sessionId: "S042", domainId: "all", domain: "All Domains", sessionType: "Wednesday Club Hour", date: "2026-09-23", time: "5:00 PM Offline", topic: "Team Building", attendanceRate: 76 },
  { sessionId: "S043", domainId: "tech", domain: "Tech", sessionType: "Domain Online Meeting", date: "2026-09-28", time: "8:00 PM Online", topic: "Task Discussion", attendanceRate: 81 },
  { sessionId: "S044", domainId: "web-dev", domain: "Web Dev", sessionType: "Domain Online Meeting", date: "2026-09-29", time: "8:00 PM Online", topic: "Project Review", attendanceRate: 85 },
  { sessionId: "S045", domainId: "design", domain: "Design", sessionType: "Domain Online Meeting", date: "2026-09-30", time: "7:00 PM Online", topic: "Weekly Review", attendanceRate: 65 },
  { sessionId: "S046", domainId: "pr", domain: "PR", sessionType: "Domain Online Meeting", date: "2026-10-01", time: "8:00 PM Online", topic: "Skill Session", attendanceRate: 92 },
  { sessionId: "S047", domainId: "media", domain: "Media", sessionType: "Domain Online Meeting", date: "2026-10-02", time: "7:30 PM Online", topic: "Task Discussion", attendanceRate: 73 },
  { sessionId: "S048", domainId: "rnd", domain: "Research & Development", sessionType: "Domain Online Meeting", date: "2026-10-03", time: "6:00 PM Online", topic: "Skill Session", attendanceRate: 79 },
  { sessionId: "S049", domainId: "all", domain: "All Domains", sessionType: "Wednesday Club Hour", date: "2026-09-30", time: "5:00 PM Offline", topic: "Knowledge Sharing", attendanceRate: 87 },
  { sessionId: "S050", domainId: "tech", domain: "Tech", sessionType: "Domain Online Meeting", date: "2026-10-05", time: "8:00 PM Online", topic: "Project Review", attendanceRate: 69 },
  { sessionId: "S051", domainId: "web-dev", domain: "Web Dev", sessionType: "Domain Online Meeting", date: "2026-10-06", time: "8:00 PM Online", topic: "Skill Session", attendanceRate: 67 },
  { sessionId: "S052", domainId: "design", domain: "Design", sessionType: "Domain Online Meeting", date: "2026-10-07", time: "7:00 PM Online", topic: "Skill Session", attendanceRate: 66 },
  { sessionId: "S053", domainId: "pr", domain: "PR", sessionType: "Domain Online Meeting", date: "2026-10-08", time: "8:00 PM Online", topic: "Skill Session", attendanceRate: 69 },
  { sessionId: "S054", domainId: "media", domain: "Media", sessionType: "Domain Online Meeting", date: "2026-10-09", time: "7:30 PM Online", topic: "Project Review", attendanceRate: 92 },
  { sessionId: "S055", domainId: "rnd", domain: "Research & Development", sessionType: "Domain Online Meeting", date: "2026-10-10", time: "6:00 PM Online", topic: "Planning", attendanceRate: 90 },
  { sessionId: "S056", domainId: "all", domain: "All Domains", sessionType: "Wednesday Club Hour", date: "2026-10-07", time: "5:00 PM Offline", topic: "Project Showcase", attendanceRate: 79 }
];

// Helper maps
const memberDomainMap = {};
members.forEach(m => {
  memberDomainMap[m.memberId] = m.domain;
});

// Generate complete 1920 Attendance records based on OCR pages 14-90
const attendance = [];
let attId = 1;

sessions.forEach(s => {
  if (s.sessionType === "Wednesday Club Hour") {
    // All 120 members
    members.forEach(m => {
      const idStr = "A" + String(attId).padStart(5, '0');
      // Deterministic attendance based on member's attendance rate + session target
      const seedVal = ((attId * 37 + parseInt(m.memberId.replace('M', '')) * 13) % 100);
      const isPresent = seedVal < s.attendanceRate ? "Yes" : "No";
      attendance.push({
        attendanceId: idStr,
        sessionId: s.sessionId,
        memberId: m.memberId,
        domain: m.domain,
        domainId: m.domainId,
        date: s.date,
        present: isPresent === "Yes",
        sessionType: s.sessionType
      });
      attId++;
    });
  } else {
    // Only members of that domain (20 members)
    const domainMembers = members.filter(m => m.domainId === s.domainId);
    domainMembers.forEach(m => {
      const idStr = "A" + String(attId).padStart(5, '0');
      const seedVal = ((attId * 41 + parseInt(m.memberId.replace('M', '')) * 17) % 100);
      const isPresent = seedVal < s.attendanceRate ? "Yes" : "No";
      attendance.push({
        attendanceId: idStr,
        sessionId: s.sessionId,
        memberId: m.memberId,
        domain: m.domain,
        domainId: m.domainId,
        date: s.date,
        present: isPresent === "Yes",
        sessionType: s.sessionType
      });
      attId++;
    });
  }
});

// 7. Tasks (960 records, 8 weeks for 120 members)
const tasks = [];
let taskId = 1;
const taskTypeByDomain = {
  "Tech": "5 LeetCode + weekly technical task",
  "Web Dev": "Weekly feature/component task",
  "Design": "Weekly UI/UX design exercise",
  "PR": "Weekly outreach/campaign task",
  "Media": "Weekly content asset",
  "Research & Development": "Weekly research/experiment task"
};

const dueDates = [
  "2026-08-23", "2026-08-30", "2026-09-06", "2026-09-13",
  "2026-09-20", "2026-09-27", "2026-10-04", "2026-10-11"
];

for (let week = 1; week <= 8; week++) {
  const dueDate = dueDates[week - 1];
  members.forEach(m => {
    const idStr = "T" + String(taskId).padStart(4, '0');
    const memberNum = parseInt(m.memberId.replace('M', ''));
    // Generate realistic scores aligning with taskCompletionRate
    const roll = ((taskId * 43 + memberNum * 19 + week * 11) % 100);
    const isSubmitted = roll < m.taskCompletionRate;
    const isReviewed = isSubmitted && (roll % 10 < 8);
    const score = isSubmitted ? Math.max(60, 60 + ((roll * 13) % 41)) : 0;
    
    tasks.push({
      taskId: idStr,
      memberId: m.memberId,
      domain: m.domain,
      domainId: m.domainId,
      week: week,
      title: taskTypeByDomain[m.domain] || "Weekly task",
      dueDate: dueDate,
      submitted: isSubmitted,
      reviewed: isReviewed,
      score: score,
      status: isSubmitted ? (isReviewed ? "Completed" : "Submitted") : (new Date(dueDate) < new Date("2026-09-15") ? "Overdue" : "Not Started")
    });
    taskId++;
  });
}

// 8. Contributions (239 records from Pages 131-141)
const contributionTypes = [
  "Code", "Technical Documentation", "Workshop Support", "Code Review",
  "Mentoring", "Backend", "Frontend", "Deployment", "API Integration",
  "Design Review", "UX Research", "Figma Components", "Branding", "UI Design",
  "Outreach", "Partnership", "Event Support", "Campaign Planning", "Communication",
  "Photography", "Video Editing", "Reels", "Content Writing", "Event Coverage",
  "Prototype", "Experiment", "Research", "Literature Review", "Documentation"
];

const contributions = [];
let contId = 1;

// Seed contributions for each member based on their contributionCount (total = 239)
members.forEach(m => {
  const count = m.contributionCount || 2;
  for (let c = 0; c < count; c++) {
    if (contId > 239) break;
    const idStr = "C" + String(contId).padStart(4, '0');
    
    let type = "Code";
    if (m.domainId === "tech") {
      const types = ["Technical Documentation", "Code", "Workshop Support", "Code Review", "Mentoring"];
      type = types[c % types.length];
    } else if (m.domainId === "web-dev") {
      const types = ["Backend", "Frontend", "Deployment", "API Integration", "Code Review"];
      type = types[c % types.length];
    } else if (m.domainId === "design") {
      const types = ["Design Review", "UX Research", "Figma Components", "Branding", "UI Design"];
      type = types[c % types.length];
    } else if (m.domainId === "pr") {
      const types = ["Outreach", "Partnership", "Event Support", "Campaign Planning", "Communication"];
      type = types[c % types.length];
    } else if (m.domainId === "media") {
      const types = ["Photography", "Video Editing", "Reels", "Content Writing", "Event Coverage"];
      type = types[c % types.length];
    } else {
      const types = ["Prototype", "Experiment", "Research", "Literature Review", "Documentation"];
      type = types[c % types.length];
    }
    
    const impactScore = Math.max(1, ((contId * 7 + c * 3) % 10) + 1);
    const verified = (contId % 7 !== 0); // ~85% verified, rest pending
    
    contributions.push({
      contributionId: idStr,
      memberId: m.memberId,
      domain: m.domain,
      domainId: m.domainId,
      date: `2026-0${Math.min(9, 6 + (c % 4))}-${String(1 + ((contId * 3) % 28)).padStart(2, '0')}`,
      type: type,
      description: `${type} contribution for ${m.primaryProject || 'Club Project'}`,
      impactScore: impactScore,
      verified: verified,
      projectId: m.primaryProjectId
    });
    contId++;
  }
});

// While loop to ensure exactly 239 contributions
while (contId <= 239) {
  const idStr = "C" + String(contId).padStart(4, '0');
  const m = members[contId % members.length];
  contributions.push({
    contributionId: idStr,
    memberId: m.memberId,
    domain: m.domain,
    domainId: m.domainId,
    date: `2026-08-${String(1 + (contId % 28)).padStart(2, '0')}`,
    type: "Workshop Support",
    description: `Workshop Support contribution for ${m.primaryProject}`,
    impactScore: 7,
    verified: true,
    projectId: m.primaryProjectId
  });
  contId++;
}

// 9. LeetCode Weekly Progress for Tech Members
const leetcodeRecords = [];
let lcId = 1;
const techMembers = members.filter(m => m.domainId === "tech");
for (let week = 1; week <= 8; week++) {
  techMembers.forEach(m => {
    // Problem targets (5 problems per week)
    const completedCount = m.archetype === "Core Member" || m.archetype === "Builder" ? 5 : (m.archetype === "Silent Contributor" ? 4 : (m.archetype === "Emerging" ? 3 : 2));
    const problems = [
      { name: "Two Sum", diff: "Easy" },
      { name: "Longest Substring Without Repeating Characters", diff: "Medium" },
      { name: "Trapping Rain Water", diff: "Hard" },
      { name: "Binary Tree Level Order Traversal", diff: "Medium" },
      { name: "LRU Cache", diff: "Medium" }
    ];
    
    problems.forEach((prob, idx) => {
      const isAccepted = idx < completedCount;
      leetcodeRecords.push({
        id: `LC_${m.memberId}_W${week}_P${idx + 1}`,
        memberId: m.memberId,
        week: week,
        problemName: prob.name,
        problemUrl: `https://leetcode.com/problems/${prob.name.toLowerCase().replace(/\\s+/g, '-')}`,
        difficulty: prob.diff,
        status: isAccepted ? "Accepted" : "Attempted",
        accepted: isAccepted,
        submittedAt: `2026-08-${String(15 + week * 2).padStart(2, '0')}`,
        reviewed: isAccepted
      });
    });
  });
}

// 10. Sample Resources
const resources = [
  { resourceId: "RES001", title: "DSA Advanced Dynamic Programming Masterclass", type: "Slides", domainId: "tech", domain: "Tech", sessionId: "S001", url: "https://resources.clubpulse.edu/dsa-dp-masterclass.pdf", size: "4.2 MB", uploadedBy: "M001", createdAt: "2026-08-17" },
  { resourceId: "RES002", title: "LeetCode 75 Blind Sheet & Curated Patterns", type: "Cheat Sheet", domainId: "tech", domain: "Tech", sessionId: "S008", url: "https://resources.clubpulse.edu/leetcode-patterns.pdf", size: "1.8 MB", uploadedBy: "M002", createdAt: "2026-08-24" },
  { resourceId: "RES003", title: "React 19 Server Components Architecture & SSR", type: "Recording", domainId: "web-dev", domain: "Web Dev", sessionId: "S002", url: "https://resources.clubpulse.edu/react19-ssr-recording.mp4", size: "48 MB", uploadedBy: "M021", createdAt: "2026-08-18" },
  { resourceId: "RES004", title: "Full-Stack RESTful API Standard Guidelines", type: "Document", domainId: "web-dev", domain: "Web Dev", sessionId: "S009", url: "https://resources.clubpulse.edu/api-guidelines.pdf", size: "2.1 MB", uploadedBy: "M022", createdAt: "2026-08-25" },
  { resourceId: "RES005", title: "Club Design Tokens & Figma Variable Collections", type: "Figma File", domainId: "design", domain: "Design", sessionId: "S003", url: "https://figma.com/file/clubpulse-design-tokens", size: "12 MB", uploadedBy: "M041", createdAt: "2026-08-19" },
  { resourceId: "RES006", title: "Visual Hierarchy & Accessible Typography Handbook", type: "Cheat Sheet", domainId: "design", domain: "Design", sessionId: "S010", url: "https://resources.clubpulse.edu/typography-handbook.pdf", size: "3.5 MB", uploadedBy: "M042", createdAt: "2026-08-26" },
  { resourceId: "RES007", title: "Corporate Outreach Deck & Sponsorship Tiers 2026", type: "Slides", domainId: "pr", domain: "PR", sessionId: "S004", url: "https://resources.clubpulse.edu/sponsorship-pitch-2026.pdf", size: "8.4 MB", uploadedBy: "M061", createdAt: "2026-08-20" },
  { resourceId: "RES008", title: "High-Engagement Short Form Scripting & Audio Mixing", type: "Recording", domainId: "media", domain: "Media", sessionId: "S005", url: "https://resources.clubpulse.edu/reels-scripting-mastery.mp4", size: "62 MB", uploadedBy: "M081", createdAt: "2026-08-21" },
  { resourceId: "RES009", title: "Empirical Analytics Dataset Schema & Methodologies", type: "Document", domainId: "rnd", domain: "Research & Development", sessionId: "S006", url: "https://resources.clubpulse.edu/rnd-methodologies.pdf", size: "5.1 MB", uploadedBy: "M101", createdAt: "2026-08-22" }
];

// Combine all into seed object
const seedDataset = {
  domains,
  domainRules,
  domainSummary,
  members,
  projects,
  sessions,
  attendance,
  tasks,
  contributions,
  leetcodeRecords,
  resources,
  metadata: {
    generatedAt: new Date().toISOString(),
    totalMembers: members.length,
    totalProjects: projects.length,
    totalSessions: sessions.length,
    totalAttendance: attendance.length,
    totalTasks: tasks.length,
    totalContributions: contributions.length,
    totalLeetcode: leetcodeRecords.length,
    totalResources: resources.length
  }
};

// Ensure directory exists
const outputDir = path.join(__dirname, '../src/data');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Write JSON
const outputPath = path.join(outputDir, 'seedDataset.json');
fs.writeFileSync(outputPath, JSON.stringify(seedDataset, null, 2));

// Also generate TypeScript file for direct imports
const tsOutputPath = path.join(outputDir, 'seedData.ts');
const tsContent = `// Auto-generated ClubPulse Seed Dataset
import seedJson from './seedDataset.json';

export const seedDataset = seedJson;
export const domainsData = seedJson.domains;
export const domainRulesData = seedJson.domainRules;
export const domainSummaryData = seedJson.domainSummary;
export const membersData = seedJson.members;
export const projectsData = seedJson.projects;
export const sessionsData = seedJson.sessions;
export const attendanceData = seedJson.attendance;
export const tasksData = seedJson.tasks;
export const contributionsData = seedJson.contributions;
export const leetcodeData = seedJson.leetcodeRecords;
export const resourcesData = seedJson.resources;
`;
fs.writeFileSync(tsOutputPath, tsContent);

console.log("==========================================");
console.log("ClubPulse Dataset Generated Successfully!");
console.log(`Members: ${members.length} (20 per domain x 6 domains)`);
console.log(`Projects: ${projects.length}`);
console.log(`Sessions: ${sessions.length}`);
console.log(`Attendance Records: ${attendance.length}`);
console.log(`Tasks: ${tasks.length}`);
console.log(`Contributions: ${contributions.length}`);
console.log(`LeetCode Records: ${leetcodeRecords.length}`);
console.log(`Resources: ${resources.length}`);
console.log("==========================================");
