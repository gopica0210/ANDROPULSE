# CLUBPULSE

### Tagline
**From Club Activity to Actionable Intelligence**

### Core USP
> **ClubPulse doesn’t just measure participation. It understands it, validates it, predicts it, and helps leaders act.**

---

## 🌟 Executive Overview
ClubPulse is a full-stack, role-based club health, intelligence, and early-warning decision-support system. It unifies disparate club activity streams—**attendance, tasks, project milestones, workshops, resources, and peer contributions**—into a single explainable intelligence layer.

### The Intelligence Pipeline
```text
ACTIVITY → ANALYSIS → INSIGHT → WHY? → PREDICT → PULSEGUARD → ACTION → RESULT
```

---

## 🚀 Key Features

1. **Role-Based Access Control (RBAC)**:
   - **President & Vice President**: Full club-wide analytics, all 6 domains, PulseGuard pipeline, Action Center, global settings.
   - **Domain Leaders (Chief / Lead / Co-Lead)**: Domain-scoped dashboard, member tracking, session attendance marking, task grading, project sprint milestones.
   - **Members**: Personal engagement fingerprint, my tasks & submissions, progression journey, attendance logs, resources.
   - **Instant Demo Role Switcher**: Switch live between President, VP, Domain Leads, and Members with 1-click.

2. **6 Domains & 120-Member Seed Dataset**:
   - Tech (DSA, LeetCode 5/week target, coding tracker)
   - Web Dev (Frontend, backend APIs, project showcases)
   - Design (UI/UX, design systems, Figma tokens)
   - PR (Outreach pipelines, corporate sponsorship, recruitment)
   - Media (Video editing, reels series, event photography)
   - Research & Development (Prototypes, literature reviews, AI studies)

3. **PulseGuard™ 5-Step Safety Layer**:
   - `Detect` → `Significance Check` → `Historical Check` → `Context Check` → `Domain Rules` → `Validate / Suppress / Downgrade`.
   - Protects **Silent Contributors** (low attendance, high code/project contributions) from being falsely labeled inactive.

4. **Why Engine™ Root-Cause Decomposition**:
   - Causal driver decomposition across Task Completion, Project Participation, Attendance, Workshops, and Contributions.

5. **Ask ClubPulse™ Natural-Language Analytics**:
   - Controlled analytical query engine answering natural-language queries grounded in live Firestore activity data.

6. **Wednesday Club Hour Tracker**:
   - Segregated offline club-wide session tracking with cross-domain turnout analytics.

7. **Tech Domain 5/Week LeetCode Tracker**:
   - Dedicated problem tracker with acceptance status, difficulty levels, and weekly target progress.

8. **Member Progression Journey Pipeline**:
   - `JOINED` → `ATTENDED` → `WORKSHOPS` → `COMPLETED TASKS` → `JOINED PROJECT` → `CONTRIBUTED` → `MENTORED` → `CURRENT`.

---

## 📦 Project Structure
```text
clubpulse/
│
├── src/
│   ├── components/
│   │   ├── charts/             # Radar fingerprint, health gauge, conversion funnel, domain bars
│   │   ├── common/             # Metric cards, archetype badges, status badges, role switcher
│   │   ├── intelligence/       # PulseGuard modal, Why engine card, prediction card, action card
│   │   ├── journey/            # Member journey timeline
│   │   ├── layout/             # Navbar, Sidebar, headers
│   │   └── leetcode/           # Tech 5/week LeetCode tracker
│   ├── data/
│   │   ├── seedDataset.json    # Complete 120-member mock dataset
│   │   └── seedData.ts         # TypeScript data access layer
│   ├── intelligence/           # Analytics engine, PulseGuard, Why engine, predictions, NLP
│   ├── pages/                  # 16 complete views & portals
│   ├── services/               # Firebase SDK, DataStore, Firestore synchronizer
│   └── types/                  # Comprehensive TypeScript interfaces
│
├── scripts/
│   ├── buildSeedDataset.js     # Seed dataset generator
│   └── importExcelToFirebase.ts# Firestore batch importer with duplicate protection
│
├── firestore.rules             # Cloud Firestore security rules
├── firestore.indexes.json      # Firestore composite indexes
├── storage.rules               # Cloud Storage security rules
├── firebase.json               # Firebase deployment configuration
├── .env.example                # Environment variables template
└── README.md                   # Setup guide
```

---

## 🛠️ Getting Started & Installation

### 1. Prerequisites
- Node.js (v18+)
- npm or yarn

### 2. Install Dependencies
```bash
npm install
```

### 3. Firebase Configuration
Create a `.env` file in the root directory:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Deploy Firestore Rules & Indexes
```bash
firebase deploy --only firestore:rules,firestore:indexes,storage
```

### 5. Seed Database into Cloud Firestore
Run the batch importer script:
```bash
npm run seed
```
*(Or use the Data Health & Seed Importer tab inside Settings in the UI).*

### 6. Start Development Server
```bash
npm run dev
```

---

## 🧪 Competition Demo Flow (20-Step Script)
1. **President Login**: View Overall Club Health (86.3/100).
2. **Review Trend**: Inspect positive and negative drivers.
3. **Open Pulse Alert**: Review "Potential At-Risk Signal" for M004.
4. **Why Engine**: Observe causal factor decomposition.
5. **Inspect PulseGuard**: Review 5-step safety checks (Significance, History, Context, Rules).
6. **Silent Contributor Check**: Inspect M005 (Rahul Reddy) — low attendance (55%) but 11 contributions; alert suppressed.
7. **Drill Down to Domain**: Open Tech Domain dashboard.
8. **LeetCode Progress**: Track 5 LeetCode problems/week for Tech members.
9. **Open Member Profile**: View Radar Fingerprint & Member Journey timeline.
10. **Open Sessions**: Filter Wednesday Club Hour offline sessions.
11. **Mark Attendance**: Batch-mark session attendance; observe live metric recalculation.
12. **Create Task**: Assign Week 8 practice task.
13. **Submit Solution**: Member submits GitHub PR URL.
14. **Grade Task**: Leader reviews and assigns score.
15. **Log Contribution**: Record verified peer mentoring contribution.
16. **Learning Funnel**: Inspect Registered → Attended → Resource → Submitted → Completed yield.
17. **Predictive Risk**: Review future trajectory forecasts.
18. **Action Center**: Dispatch recommended peer pairing intervention.
19. **Recognition**: Celebrate top builders with confetti.
20. **Ask ClubPulse**: Query "Which members are becoming inactive?" and get grounded natural-language response.

---

## 🔒 Security
All CRUD operations, private member intelligence, and domain administration are guarded by **Cloud Firestore Security Rules** (`firestore.rules`) server-side.
