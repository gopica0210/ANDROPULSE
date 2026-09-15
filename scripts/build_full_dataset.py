import json
import os

os.makedirs("src/data", exist_ok=True)

# 1. Domains
domains = [
    {
        "id": "tech",
        "name": "Tech",
        "description": "Core algorithms, competitive programming, DSA sprints, technical problem solving and systems.",
        "meetingDay": "Monday",
        "meetingTime": "8:00 PM",
        "meetingMode": "Online",
        "focus": "DSA, coding practice, technical problem solving",
        "color": "#3B82F6",
        "icon": "Code2",
        "active": True
    },
    {
        "id": "web-dev",
        "name": "Web Dev",
        "description": "Full-stack development, modern web applications, APIs, UI implementation, and cloud deployment.",
        "meetingDay": "Tuesday",
        "meetingTime": "8:00 PM",
        "meetingMode": "Online",
        "focus": "Frontend, backend, APIs, deployment",
        "color": "#10B981",
        "icon": "Globe",
        "active": True
    },
    {
        "id": "design",
        "name": "Design",
        "description": "UI/UX, design systems, Figma component architectures, visual brand identities and user research.",
        "meetingDay": "Wednesday",
        "meetingTime": "7:00 PM",
        "meetingMode": "Online",
        "focus": "UI/UX, graphics, branding, design systems",
        "color": "#EC4899",
        "icon": "Palette",
        "active": True
    },
    {
        "id": "pr",
        "name": "PR",
        "description": "Public relations, industry partnerships, campus outreach, event sponsorship, and brand communication.",
        "meetingDay": "Thursday",
        "meetingTime": "8:00 PM",
        "meetingMode": "Online",
        "focus": "Outreach, partnerships, communication, campaigns",
        "color": "#F59E0B",
        "icon": "Megaphone",
        "active": True
    },
    {
        "id": "media",
        "name": "Media",
        "description": "Digital storytelling, photography, reels production, video editing, and social media calendar execution.",
        "meetingDay": "Friday",
        "meetingTime": "7:30 PM",
        "meetingMode": "Online",
        "focus": "Photography, video, social media, content production",
        "color": "#8B5CF6",
        "icon": "Video",
        "active": True
    },
    {
        "id": "rnd",
        "name": "Research & Development",
        "description": "Emerging tech prototypes, exploratory AI research, literature reviews, and innovation studies.",
        "meetingDay": "Saturday",
        "meetingTime": "6:00 PM",
        "meetingMode": "Online",
        "focus": "Research, experimentation, innovation, documentation",
        "color": "#06B6D4",
        "icon": "FlaskConical",
        "active": True
    }
]

# 2. Domain Rules (Pages 2-3)
domain_rules = [
    {"ruleId": "R01", "domain": "Tech", "ruleNumber": 1, "rule": "Weekly domain meeting every Monday at 8 PM online.", "metric": "attendance", "threshold": 75, "weight": 25},
    {"ruleId": "R02", "domain": "Tech", "ruleNumber": 2, "rule": "Complete 5 LeetCode problems per week.", "metric": "leetcode", "threshold": 5, "weight": 25},
    {"ruleId": "R03", "domain": "Tech", "ruleNumber": 3, "rule": "Weekly technical task is assigned, submitted, checked, and discussed.", "metric": "task_completion", "threshold": 80, "weight": 20},
    {"ruleId": "R04", "domain": "Tech", "ruleNumber": 4, "rule": "Attend at least 75% of domain meetings.", "metric": "attendance_threshold", "threshold": 75, "weight": 10},
    {"ruleId": "R05", "domain": "Tech", "ruleNumber": 5, "rule": "Participate in at least one technical discussion/code review per month.", "metric": "code_review", "threshold": 1, "weight": 10},
    {"ruleId": "R06", "domain": "Tech", "ruleNumber": 6, "rule": "Project members must maintain meaningful Git commits or documented technical work.", "metric": "git_activity", "threshold": 2, "weight": 10},
    
    {"ruleId": "R07", "domain": "Web Dev", "ruleNumber": 1, "rule": "Weekly domain meeting every Tuesday at 8 PM online.", "metric": "attendance", "threshold": 75, "weight": 25},
    {"ruleId": "R08", "domain": "Web Dev", "ruleNumber": 2, "rule": "Complete one web-development practice task per week.", "metric": "task_completion", "threshold": 80, "weight": 25},
    {"ruleId": "R09", "domain": "Web Dev", "ruleNumber": 3, "rule": "Project members must make at least 2 meaningful commits per week.", "metric": "git_commits", "threshold": 2, "weight": 20},
    {"ruleId": "R10", "domain": "Web Dev", "ruleNumber": 4, "rule": "Participate in one code review or debugging discussion each month.", "metric": "code_review", "threshold": 1, "weight": 10},
    {"ruleId": "R11", "domain": "Web Dev", "ruleNumber": 5, "rule": "Attend at least 75% of domain meetings.", "metric": "attendance_threshold", "threshold": 75, "weight": 10},
    {"ruleId": "R12", "domain": "Web Dev", "ruleNumber": 6, "rule": "Major project milestones must be documented before the next review.", "metric": "milestones", "threshold": 1, "weight": 10},
    
    {"ruleId": "R13", "domain": "Design", "ruleNumber": 1, "rule": "Weekly domain meeting every Wednesday at 7 PM online.", "metric": "attendance", "threshold": 75, "weight": 25},
    {"ruleId": "R14", "domain": "Design", "ruleNumber": 2, "rule": "Submit one design exercise or design improvement each week.", "metric": "task_completion", "threshold": 80, "weight": 25},
    {"ruleId": "R15", "domain": "Design", "ruleNumber": 3, "rule": "Maintain Figma/design files with clear versions and component naming.", "metric": "figma_hygiene", "threshold": 1, "weight": 15},
    {"ruleId": "R16", "domain": "Design", "ruleNumber": 4, "rule": "Participate in at least one peer design review per month.", "metric": "design_review", "threshold": 1, "weight": 15},
    {"ruleId": "R17", "domain": "Design", "ruleNumber": 5, "rule": "Attend at least 75% of domain meetings.", "metric": "attendance_threshold", "threshold": 75, "weight": 10},
    {"ruleId": "R18", "domain": "Design", "ruleNumber": 6, "rule": "Project designs must follow the club's approved visual guidelines.", "metric": "brand_compliance", "threshold": 1, "weight": 10},
    
    {"ruleId": "R19", "domain": "PR", "ruleNumber": 1, "rule": "Weekly domain meeting every Thursday at 8 PM online.", "metric": "attendance", "threshold": 75, "weight": 25},
    {"ruleId": "R20", "domain": "PR", "ruleNumber": 2, "rule": "Complete one outreach/campaign task every week.", "metric": "task_completion", "threshold": 80, "weight": 25},
    {"ruleId": "R21", "domain": "PR", "ruleNumber": 3, "rule": "Maintain a documented outreach pipeline with status and follow-up date.", "metric": "pipeline_logging", "threshold": 1, "weight": 15},
    {"ruleId": "R22", "domain": "PR", "ruleNumber": 4, "rule": "Participate in at least 2 meaningful outreach or partnership activities per month.", "metric": "outreach_activity", "threshold": 2, "weight": 15},
    {"ruleId": "R23", "domain": "PR", "ruleNumber": 5, "rule": "Attend at least 75% of domain meetings.", "metric": "attendance_threshold", "threshold": 75, "weight": 10},
    {"ruleId": "R24", "domain": "PR", "ruleNumber": 6, "rule": "External communication must follow approved club messaging and escalation rules.", "metric": "messaging_compliance", "threshold": 1, "weight": 10},
    
    {"ruleId": "R25", "domain": "Media", "ruleNumber": 1, "rule": "Weekly domain meeting every Friday at 7:30 PM online.", "metric": "attendance", "threshold": 75, "weight": 25},
    {"ruleId": "R26", "domain": "Media", "ruleNumber": 2, "rule": "Produce at least one approved content asset per week.", "metric": "task_completion", "threshold": 80, "weight": 25},
    {"ruleId": "R27", "domain": "Media", "ruleNumber": 3, "rule": "Follow the club content calendar and submission deadlines.", "metric": "calendar_adherence", "threshold": 1, "weight": 15},
    {"ruleId": "R28", "domain": "Media", "ruleNumber": 4, "rule": "Participate in at least one photo/video/content production activity per month.", "metric": "production_activity", "threshold": 1, "weight": 15},
    {"ruleId": "R29", "domain": "Media", "ruleNumber": 5, "rule": "Attend at least 75% of domain meetings.", "metric": "attendance_threshold", "threshold": 75, "weight": 10},
    {"ruleId": "R30", "domain": "Media", "ruleNumber": 6, "rule": "Published content must pass the required review before release.", "metric": "review_pass", "threshold": 1, "weight": 10},
    
    {"ruleId": "R31", "domain": "Research & Development", "ruleNumber": 1, "rule": "Weekly domain meeting every Saturday at 6 PM online.", "metric": "attendance", "threshold": 75, "weight": 25},
    {"ruleId": "R32", "domain": "Research & Development", "ruleNumber": 2, "rule": "Complete one research/experimentation task per week.", "metric": "task_completion", "threshold": 80, "weight": 25},
    {"ruleId": "R33", "domain": "Research & Development", "ruleNumber": 3, "rule": "Maintain a research log with sources, findings, and next steps.", "metric": "research_log", "threshold": 1, "weight": 15},
    {"ruleId": "R34", "domain": "Research & Development", "ruleNumber": 4, "rule": "Present or document at least one finding every month.", "metric": "finding_presentation", "threshold": 1, "weight": 15},
    {"ruleId": "R35", "domain": "Research & Development", "ruleNumber": 5, "rule": "Attend at least 75% of domain meetings.", "metric": "attendance_threshold", "threshold": 75, "weight": 10},
    {"ruleId": "R36", "domain": "Research & Development", "ruleNumber": 6, "rule": "Experimental claims must be supported by evidence or clearly marked as hypotheses.", "metric": "evidence_standard", "threshold": 1, "weight": 10}
]

# 3. Domain Summary (Page 142)
domain_summary = [
    {"domain": "Tech", "members": 20, "avgAttendance": 74.8, "avgTaskCompletion": 74.9, "avgProjectParticipation": 69.2, "avgWorkshopParticipation": 68.5, "totalContributions": 153, "avgEngagementScore": 72.6},
    {"domain": "Web Dev", "members": 20, "avgAttendance": 71.5, "avgTaskCompletion": 76.0, "avgProjectParticipation": 74.7, "avgWorkshopParticipation": 66.5, "totalContributions": 143, "avgEngagementScore": 73.2},
    {"domain": "Design", "members": 20, "avgAttendance": 74.5, "avgTaskCompletion": 75.5, "avgProjectParticipation": 71.2, "avgWorkshopParticipation": 70.8, "totalContributions": 150, "avgEngagementScore": 73.1},
    {"domain": "PR", "members": 20, "avgAttendance": 72.2, "avgTaskCompletion": 78.2, "avgProjectParticipation": 71.0, "avgWorkshopParticipation": 70.5, "totalContributions": 140, "avgEngagementScore": 72.9},
    {"domain": "Media", "members": 20, "avgAttendance": 74.1, "avgTaskCompletion": 73.0, "avgProjectParticipation": 73.3, "avgWorkshopParticipation": 71.7, "totalContributions": 139, "avgEngagementScore": 72.9},
    {"domain": "Research & Development", "members": 20, "avgAttendance": 74.8, "avgTaskCompletion": 75.6, "avgProjectParticipation": 72.2, "avgWorkshopParticipation": 75.1, "totalContributions": 165, "avgEngagementScore": 74.1}
]

print("Basic structures loaded.")
