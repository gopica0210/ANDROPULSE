import json
import os
import re

# Let's ensure directories exist
os.makedirs("src/data", exist_ok=True)
os.makedirs("scripts", exist_ok=True)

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
        "color": "#3B82F6", # Blue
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
        "color": "#10B981", # Emerald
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
        "color": "#EC4899", # Pink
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
        "color": "#F59E0B", # Amber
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
        "color": "#8B5CF6", # Purple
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
        "color": "#06B6D4", # Cyan
        "icon": "FlaskConical",
        "active": True
    }
]

# 2. Domain Rules (from Pages 2-3)
domain_rules = [
    {"domain": "Tech", "ruleNumber": 1, "rule": "Weekly domain meeting every Monday at 8 PM online."},
    {"domain": "Tech", "ruleNumber": 2, "rule": "Complete 5 LeetCode problems per week."},
    {"domain": "Tech", "ruleNumber": 3, "rule": "Weekly technical task is assigned, submitted, checked, and discussed."},
    {"domain": "Tech", "ruleNumber": 4, "rule": "Attend at least 75% of domain meetings."},
    {"domain": "Tech", "ruleNumber": 5, "rule": "Participate in at least one technical discussion/code review per month."},
    {"domain": "Tech", "ruleNumber": 6, "rule": "Project members must maintain meaningful Git commits or documented technical work."},
    
    {"domain": "Web Dev", "ruleNumber": 1, "rule": "Weekly domain meeting every Tuesday at 8 PM online."},
    {"domain": "Web Dev", "ruleNumber": 2, "rule": "Complete one web-development practice task per week."},
    {"domain": "Web Dev", "ruleNumber": 3, "rule": "Project members must make at least 2 meaningful commits per week."},
    {"domain": "Web Dev", "ruleNumber": 4, "rule": "Participate in one code review or debugging discussion each month."},
    {"domain": "Web Dev", "ruleNumber": 5, "rule": "Attend at least 75% of domain meetings."},
    {"domain": "Web Dev", "ruleNumber": 6, "rule": "Major project milestones must be documented before the next review."},
    
    {"domain": "Design", "ruleNumber": 1, "rule": "Weekly domain meeting every Wednesday at 7 PM online."},
    {"domain": "Design", "ruleNumber": 2, "rule": "Submit one design exercise or design improvement each week."},
    {"domain": "Design", "ruleNumber": 3, "rule": "Maintain Figma/design files with clear versions and component naming."},
    {"domain": "Design", "ruleNumber": 4, "rule": "Participate in at least one peer design review per month."},
    {"domain": "Design", "ruleNumber": 5, "rule": "Attend at least 75% of domain meetings."},
    {"domain": "Design", "ruleNumber": 6, "rule": "Project designs must follow the club's approved visual guidelines."},
    
    {"domain": "PR", "ruleNumber": 1, "rule": "Weekly domain meeting every Thursday at 8 PM online."},
    {"domain": "PR", "ruleNumber": 2, "rule": "Complete one outreach/campaign task every week."},
    {"domain": "PR", "ruleNumber": 3, "rule": "Maintain a documented outreach pipeline with status and follow-up date."},
    {"domain": "PR", "ruleNumber": 4, "rule": "Participate in at least 2 meaningful outreach or partnership activities per month."},
    {"domain": "PR", "ruleNumber": 5, "rule": "Attend at least 75% of domain meetings."},
    {"domain": "PR", "ruleNumber": 6, "rule": "External communication must follow approved club messaging and escalation rules."},
    
    {"domain": "Media", "ruleNumber": 1, "rule": "Weekly domain meeting every Friday at 7:30 PM online."},
    {"domain": "Media", "ruleNumber": 2, "rule": "Produce at least one approved content asset per week."},
    {"domain": "Media", "ruleNumber": 3, "rule": "Follow the club content calendar and submission deadlines."},
    {"domain": "Media", "ruleNumber": 4, "rule": "Participate in at least one photo/video/content production activity per month."},
    {"domain": "Media", "ruleNumber": 5, "rule": "Attend at least 75% of domain meetings."},
    {"domain": "Media", "ruleNumber": 6, "rule": "Published content must pass the required review before release."},
    
    {"domain": "Research & Development", "ruleNumber": 1, "rule": "Weekly domain meeting every Saturday at 6 PM online."},
    {"domain": "Research & Development", "ruleNumber": 2, "rule": "Complete one research/experimentation task per week."},
    {"domain": "Research & Development", "ruleNumber": 3, "rule": "Maintain a research log with sources, findings, and next steps."},
    {"domain": "Research & Development", "ruleNumber": 4, "rule": "Present or document at least one finding every month."},
    {"domain": "Research & Development", "ruleNumber": 5, "rule": "Attend at least 75% of domain meetings."},
    {"domain": "Research & Development", "ruleNumber": 6, "rule": "Experimental claims must be supported by evidence or clearly marked as hypotheses."}
]

print("Domain rules defined:", len(domain_rules))
