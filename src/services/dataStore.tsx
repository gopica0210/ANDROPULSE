import React, { createContext, useContext, useState } from 'react';
import { 
  User, 
  UserRole, 
  DomainId, 
  Member, 
  Domain, 
  DomainRule, 
  Session, 
  AttendanceRecord, 
  Task, 
  Project, 
  Contribution, 
  LeetCodeRecord, 
  Resource, 
  Alert, 
  Recommendation, 
  AuditLog, 
  SettingsConfig
} from '../types';
import { 
  domainsData, 
  domainRulesData, 
  membersData, 
  projectsData, 
  sessionsData, 
  attendanceData, 
  tasksData, 
  contributionsData, 
  leetcodeData, 
  resourcesData
} from '../data/seedData';
import { 
  calculateClubHealth, 
  calculateMemberEngagement, 
  classifyMemberArchetype,
  defaultSettings,
  ClubHealthMetrics
} from '../intelligence/analyticsEngine';
import { generateSystemAlerts } from '../intelligence/pulseGuard';
import { generateActionRecommendations } from '../intelligence/recommendations';

// Preset Demo Users for seamless RBAC testing
export const DEMO_USERS: User[] = [
  {
    uid: "user-president",
    name: "Aravind Swaminathan",
    email: "president@clubpulse.edu",
    role: "President",
    active: true,
    createdAt: "2026-01-01"
  },
  {
    uid: "user-vp",
    name: "Meera Subramanian",
    email: "vp@clubpulse.edu",
    role: "Vice President",
    active: true,
    createdAt: "2026-01-01"
  },
  {
    uid: "user-tech-chief",
    name: "Arun Kumar",
    email: "arun.kumar@clubpulse.edu",
    role: "Chief",
    domainId: "tech",
    memberId: "M001",
    active: true,
    createdAt: "2026-02-22"
  },
  {
    uid: "user-web-lead",
    name: "Priya Sharma",
    email: "priya.sharma@clubpulse.edu",
    role: "Lead",
    domainId: "web-dev",
    memberId: "M022",
    active: true,
    createdAt: "2026-08-04"
  },
  {
    uid: "user-design-colead",
    name: "Kavin Reddy",
    email: "kavin.reddy@clubpulse.edu",
    role: "Co-Lead",
    domainId: "design",
    memberId: "M043",
    active: true,
    createdAt: "2026-05-06"
  },
  {
    uid: "user-member-tech",
    name: "Rahul Reddy",
    email: "rahul.reddy@clubpulse.edu",
    role: "Member",
    domainId: "tech",
    memberId: "M005", // Silent Contributor!
    active: true,
    createdAt: "2026-06-20"
  },
  {
    uid: "user-member-pr",
    name: "Divya Krishnan",
    email: "divya.krishnan@clubpulse.edu",
    role: "Member",
    domainId: "pr",
    memberId: "M066", // Core Member!
    active: true,
    createdAt: "2026-05-08"
  }
];

interface DataContextType {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  switchRole: (role: UserRole, domainId?: DomainId, memberId?: string) => void;
  members: Member[];
  domains: Domain[];
  domainRules: DomainRule[];
  projects: Project[];
  sessions: Session[];
  attendance: AttendanceRecord[];
  tasks: Task[];
  contributions: Contribution[];
  leetcodeRecords: LeetCodeRecord[];
  resources: Resource[];
  alerts: Alert[];
  recommendations: Recommendation[];
  auditLogs: AuditLog[];
  settings: SettingsConfig;
  clubHealth: ClubHealthMetrics;
  
  // Operational Actions
  markAttendance: (sessionId: string, memberId: string, present: boolean) => void;
  batchMarkAttendance: (sessionId: string, records: Array<{ memberId: string; present: boolean }>) => void;
  createSession: (session: Partial<Session>) => void;
  createTask: (task: Partial<Task>) => void;
  submitTask: (taskId: string, submissionUrl: string) => void;
  reviewTask: (taskId: string, score: number, feedback: string) => void;
  createContribution: (contribution: Partial<Contribution>) => void;
  verifyContribution: (contributionId: string, verified: boolean) => void;
  createProject: (project: Partial<Project>) => void;
  updateProjectMilestones: (projectId: string, completed: number, health: number) => void;
  createResource: (resource: Partial<Resource>) => void;
  updateLeetCodeProgress: (recordId: string, accepted: boolean) => void;
  dismissAlert: (alertId: string) => void;
  actionRecommendation: (recId: string) => void;
  updateSettings: (newSettings: Partial<SettingsConfig>) => void;
  updateDomainRule: (ruleId: string, threshold: number, weight: number, enabled: boolean) => void;
  resetToDefaultSeed: () => void;
  isFirebaseConnected: boolean;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'clubpulse_store_v1';

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(DEMO_USERS[0]); // Default President
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_members`);
    return saved ? JSON.parse(saved) : (membersData as Member[]);
  });
  const [domains, setDomains] = useState<Domain[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_domains`);
    return saved ? JSON.parse(saved) : (domainsData as Domain[]);
  });
  const [domainRules, setDomainRules] = useState<DomainRule[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_rules`);
    return saved ? JSON.parse(saved) : (domainRulesData as DomainRule[]);
  });
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_projects`);
    return saved ? JSON.parse(saved) : (projectsData as Project[]);
  });
  const [sessions, setSessions] = useState<Session[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_sessions`);
    return saved ? JSON.parse(saved) : (sessionsData as Session[]);
  });
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_attendance`);
    return saved ? JSON.parse(saved) : (attendanceData as AttendanceRecord[]);
  });
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_tasks`);
    return saved ? JSON.parse(saved) : (tasksData as Task[]);
  });
  const [contributions, setContributions] = useState<Contribution[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_contributions`);
    return saved ? JSON.parse(saved) : (contributionsData as Contribution[]);
  });
  const [leetcodeRecords, setLeetcodeRecords] = useState<LeetCodeRecord[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_leetcode`);
    return saved ? JSON.parse(saved) : (leetcodeData as LeetCodeRecord[]);
  });
  const [resources, setResources] = useState<Resource[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_resources`);
    return saved ? JSON.parse(saved) : (resourcesData as Resource[]);
  });
  const [settings, setSettings] = useState<SettingsConfig>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_settings`);
    return saved ? JSON.parse(saved) : defaultSettings;
  });
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_auditLogs`);
    return saved ? JSON.parse(saved) : [
      {
        logId: "LOG_001",
        actorUid: "system",
        actorName: "System Bootstrapper",
        actorRole: "Admin",
        action: "INITIAL_SEED_IMPORT",
        entityType: "dataset",
        entityId: "seed-120-members",
        timestamp: new Date().toISOString(),
        details: "120 members across 6 domains, 24 projects, 56 sessions, 1920 attendance records, 960 tasks imported."
      }
    ];
  });

  const [alerts, setAlerts] = useState<Alert[]>(() => generateSystemAlerts(members));
  const [recommendations, setRecommendations] = useState<Recommendation[]>(() => generateActionRecommendations(members));
  const [isFirebaseConnected] = useState<boolean>(true);
  const [syncStatus, _setSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('synced');

  // Recalculate Club Health dynamically
  const clubHealth = calculateClubHealth(members, settings);

  // Recalculate Member and Domain metrics whenever activity data changes
  const recalculateAllMetrics = (
    currentMembers: Member[], 
    currentAtt: AttendanceRecord[], 
    currentTasks: Task[], 
    currentContr: Contribution[]
  ) => {
    const updatedMembers = currentMembers.map(m => {
      // Calculate attendance rate from raw attendance records
      const memberAttRecords = currentAtt.filter(a => a.memberId === m.memberId);
      let calculatedAttRate = m.attendanceRate;
      if (memberAttRecords.length > 0) {
        const presentCount = memberAttRecords.filter(a => a.present).length;
        calculatedAttRate = Math.round((presentCount / memberAttRecords.length) * 100);
      }

      // Calculate task completion rate from raw tasks
      const memberTasks = currentTasks.filter(t => t.memberId === m.memberId);
      let calculatedTaskRate = m.taskCompletionRate;
      if (memberTasks.length > 0) {
        const completedTasks = memberTasks.filter(t => t.submitted).length;
        calculatedTaskRate = Math.round((completedTasks / memberTasks.length) * 100);
      }

      // Count verified contributions
      const memberContr = currentContr.filter(c => c.memberId === m.memberId);
      const contributionCount = memberContr.length || m.contributionCount;

      const tempMember: Member = {
        ...m,
        attendanceRate: calculatedAttRate,
        taskCompletionRate: calculatedTaskRate,
        contributionCount: contributionCount
      };

      const engagementScore = calculateMemberEngagement(tempMember, settings);
      const archetype = classifyMemberArchetype({ ...tempMember, engagementScore }, settings);

      return {
        ...tempMember,
        engagementScore,
        archetype
      };
    });

    setMembers(updatedMembers);
    setAlerts(generateSystemAlerts(updatedMembers));
    setRecommendations(generateActionRecommendations(updatedMembers));
    
    // Save to local storage
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_members`, JSON.stringify(updatedMembers));
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_attendance`, JSON.stringify(currentAtt));
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_tasks`, JSON.stringify(currentTasks));
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_contributions`, JSON.stringify(currentContr));
  };

  const addAuditLog = (action: string, entityType: string, entityId: string, details: string) => {
    const newLog: AuditLog = {
      logId: `LOG_${Date.now()}`,
      actorUid: currentUser.uid,
      actorName: currentUser.name,
      actorRole: currentUser.role,
      action,
      entityType,
      entityId,
      timestamp: new Date().toISOString(),
      details
    };
    const updatedLogs = [newLog, ...auditLogs];
    setAuditLogs(updatedLogs);
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_auditLogs`, JSON.stringify(updatedLogs));
  };

  // Role Switcher for instant testing
  const switchRole = (role: UserRole, domainId?: DomainId, memberId?: string) => {
    const matched = DEMO_USERS.find(u => u.role === role && (!domainId || u.domainId === domainId));
    if (matched) {
      setCurrentUser(matched);
    } else {
      // Create custom role profile
      const customUser: User = {
        uid: `user-${role.toLowerCase()}-${domainId || 'general'}`,
        name: memberId ? (members.find(m => m.memberId === memberId)?.name || `${domainId?.toUpperCase()} Leader`) : `${role} User`,
        email: `${role.toLowerCase()}@clubpulse.edu`,
        role: role,
        domainId: domainId,
        memberId: memberId,
        active: true,
        createdAt: new Date().toISOString()
      };
      setCurrentUser(customUser);
    }
  };

  // Operational Actions
  const markAttendance = (sessionId: string, memberId: string, present: boolean) => {
    const updatedAtt = attendance.map(a => {
      if (a.sessionId === sessionId && a.memberId === memberId) {
        return { ...a, present, markedBy: currentUser.name, markedAt: new Date().toISOString() };
      }
      return a;
    });
    setAttendance(updatedAtt);
    addAuditLog('ATTENDANCE_MARKED', 'attendance', `${sessionId}_${memberId}`, `Marked ${present ? 'Present' : 'Absent'} for ${memberId} in session ${sessionId}`);
    recalculateAllMetrics(members, updatedAtt, tasks, contributions);
  };

  const batchMarkAttendance = (sessionId: string, records: Array<{ memberId: string; present: boolean }>) => {
    const recordMap = new Map(records.map(r => [r.memberId, r.present]));
    const updatedAtt = attendance.map(a => {
      if (a.sessionId === sessionId && recordMap.has(a.memberId)) {
        return { ...a, present: !!recordMap.get(a.memberId), markedBy: currentUser.name, markedAt: new Date().toISOString() };
      }
      return a;
    });
    setAttendance(updatedAtt);
    addAuditLog('BATCH_ATTENDANCE_SUBMITTED', 'session', sessionId, `Submitted attendance for ${records.length} members in session ${sessionId}`);
    recalculateAllMetrics(members, updatedAtt, tasks, contributions);
  };

  const createSession = (sessionData: Partial<Session>) => {
    const newSessionId = `S${String(sessions.length + 1).padStart(3, '0')}`;
    const newSession: Session = {
      sessionId: newSessionId,
      domainId: sessionData.domainId || 'tech',
      domain: sessionData.domain || 'Tech',
      sessionType: sessionData.sessionType || 'Domain Online Meeting',
      date: sessionData.date || new Date().toISOString().split('T')[0],
      time: sessionData.time || '8:00 PM Online',
      topic: sessionData.topic || 'Weekly Sprint Review',
      attendanceRate: 0,
      description: sessionData.description || 'Regular scheduled domain session',
      responsibleLeaderId: currentUser.memberId || 'M001'
    };

    const updatedSessions = [newSession, ...sessions];
    setSessions(updatedSessions);
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_sessions`, JSON.stringify(updatedSessions));

    // Create initial blank attendance records for this session
    const domainMembers = newSession.sessionType === 'Wednesday Club Hour'
      ? members
      : members.filter(m => m.domainId === newSession.domainId);

    const newAttRecords: AttendanceRecord[] = domainMembers.map((m, idx) => ({
      attendanceId: `A${String(attendance.length + idx + 1).padStart(5, '0')}`,
      sessionId: newSessionId,
      memberId: m.memberId,
      domain: m.domain,
      domainId: m.domainId,
      date: newSession.date,
      present: false,
      sessionType: newSession.sessionType
    }));

    const updatedAtt = [...attendance, ...newAttRecords];
    setAttendance(updatedAtt);
    addAuditLog('SESSION_CREATED', 'session', newSessionId, `Created session "${newSession.topic}" for ${newSession.domain}`);
  };

  const createTask = (taskData: Partial<Task>) => {
    const newTaskId = `T${String(tasks.length + 1).padStart(4, '0')}`;
    const newTask: Task = {
      taskId: newTaskId,
      memberId: taskData.memberId || 'M001',
      domain: taskData.domain || 'Tech',
      domainId: taskData.domainId || 'tech',
      week: taskData.week || 8,
      title: taskData.title || 'Technical Practice Task',
      dueDate: taskData.dueDate || '2026-10-18',
      submitted: false,
      reviewed: false,
      score: 0,
      status: 'Not Started',
      description: taskData.description || 'Complete the assigned practical problem set'
    };

    const updatedTasks = [newTask, ...tasks];
    setTasks(updatedTasks);
    addAuditLog('TASK_CREATED', 'task', newTaskId, `Assigned task "${newTask.title}" to member ${newTask.memberId}`);
    recalculateAllMetrics(members, attendance, updatedTasks, contributions);
  };

  const submitTask = (taskId: string, submissionUrl: string) => {
    const updatedTasks = tasks.map(t => {
      if (t.taskId === taskId) {
        return {
          ...t,
          submitted: true,
          status: 'Submitted' as const,
          submissionUrl: submissionUrl || 'https://github.com/clubpulse/task-submission'
        };
      }
      return t;
    });
    setTasks(updatedTasks);
    addAuditLog('TASK_SUBMITTED', 'task', taskId, `Submitted solution for task ${taskId}`);
    recalculateAllMetrics(members, attendance, updatedTasks, contributions);
  };

  const reviewTask = (taskId: string, score: number, feedback: string) => {
    const updatedTasks = tasks.map(t => {
      if (t.taskId === taskId) {
        return {
          ...t,
          reviewed: true,
          score: score,
          feedback: feedback,
          status: 'Completed' as const,
          reviewedBy: currentUser.name
        };
      }
      return t;
    });
    setTasks(updatedTasks);
    addAuditLog('TASK_REVIEWED', 'task', taskId, `Reviewed task ${taskId} with score ${score}/100`);
    recalculateAllMetrics(members, attendance, updatedTasks, contributions);
  };

  const createContribution = (contributionData: Partial<Contribution>) => {
    const newContId = `C${String(contributions.length + 1).padStart(4, '0')}`;
    const newCont: Contribution = {
      contributionId: newContId,
      memberId: contributionData.memberId || currentUser.memberId || 'M001',
      domain: contributionData.domain || 'Tech',
      domainId: contributionData.domainId || 'tech',
      date: contributionData.date || new Date().toISOString().split('T')[0],
      type: contributionData.type || 'Code',
      description: contributionData.description || 'Technical implementation contribution',
      impactScore: contributionData.impactScore || 8,
      verified: false
    };

    const updatedCont = [newCont, ...contributions];
    setContributions(updatedCont);
    addAuditLog('CONTRIBUTION_LOGGED', 'contribution', newContId, `Logged ${newCont.type} contribution for ${newCont.memberId}`);
    recalculateAllMetrics(members, attendance, tasks, updatedCont);
  };

  const verifyContribution = (contributionId: string, verified: boolean) => {
    const updatedCont = contributions.map(c => {
      if (c.contributionId === contributionId) {
        return { ...c, verified, verifiedBy: currentUser.name };
      }
      return c;
    });
    setContributions(updatedCont);
    addAuditLog('CONTRIBUTION_VERIFIED', 'contribution', contributionId, `${verified ? 'Verified' : 'Rejected'} contribution ${contributionId}`);
    recalculateAllMetrics(members, attendance, tasks, updatedCont);
  };

  const createProject = (projectData: Partial<Project>) => {
    const newProjectId = `P${String(projects.length + 1).padStart(3, '0')}`;
    const newProj: Project = {
      projectId: newProjectId,
      name: projectData.name || 'New Club Project',
      domainId: projectData.domainId || 'tech',
      domain: projectData.domain || 'Tech',
      status: projectData.status || 'Active',
      startDate: projectData.startDate || new Date().toISOString().split('T')[0],
      members: projectData.members || ['M001', 'M002'],
      milestonesCompleted: 1,
      totalMilestones: 5,
      health: 85,
      description: projectData.description || 'Domain innovative collaborative project'
    };

    const updatedProjects = [newProj, ...projects];
    setProjects(updatedProjects);
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_projects`, JSON.stringify(updatedProjects));
    addAuditLog('PROJECT_CREATED', 'project', newProjectId, `Created project "${newProj.name}" in ${newProj.domain}`);
  };

  const updateProjectMilestones = (projectId: string, completed: number, health: number) => {
    const updatedProjects = projects.map(p => {
      if (p.projectId === projectId) {
        return { ...p, milestonesCompleted: completed, health: health };
      }
      return p;
    });
    setProjects(updatedProjects);
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_projects`, JSON.stringify(updatedProjects));
    addAuditLog('PROJECT_UPDATED', 'project', projectId, `Updated milestones to ${completed}/5 and health to ${health}%`);
  };

  const createResource = (resourceData: Partial<Resource>) => {
    const newResId = `RES${String(resources.length + 1).padStart(3, '0')}`;
    const newRes: Resource = {
      resourceId: newResId,
      title: resourceData.title || 'Technical Workshop Slides',
      type: resourceData.type || 'Slides',
      domainId: resourceData.domainId || 'tech',
      domain: resourceData.domain || 'Tech',
      url: resourceData.url || 'https://resources.clubpulse.edu/handout.pdf',
      size: resourceData.size || '3.5 MB',
      uploadedBy: currentUser.name,
      createdAt: new Date().toISOString().split('T')[0]
    };
    const updatedRes = [newRes, ...resources];
    setResources(updatedRes);
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_resources`, JSON.stringify(updatedRes));
    addAuditLog('RESOURCE_UPLOADED', 'resource', newResId, `Uploaded resource "${newRes.title}"`);
  };

  const updateLeetCodeProgress = (recordId: string, accepted: boolean) => {
    const updatedLC = leetcodeRecords.map(r => {
      if (r.id === recordId) {
        return { ...r, accepted, status: accepted ? 'Accepted' as const : 'Attempted' as const };
      }
      return r;
    });
    setLeetcodeRecords(updatedLC);
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_leetcode`, JSON.stringify(updatedLC));
    addAuditLog('LEETCODE_PROGRESS_UPDATED', 'leetcode', recordId, `Updated LeetCode problem status to ${accepted ? 'Accepted' : 'Attempted'}`);
  };

  const dismissAlert = (alertId: string) => {
    const updated = alerts.map(a => a.alertId === alertId ? { ...a, status: 'Dismissed' as const } : a);
    setAlerts(updated);
    addAuditLog('ALERT_DISMISSED', 'alert', alertId, `Dismissed alert ${alertId}`);
  };

  const actionRecommendation = (recId: string) => {
    const updated = recommendations.map(r => r.id === recId ? { ...r, actionTaken: true } : r);
    setRecommendations(updated);
    addAuditLog('ACTION_EXECUTED', 'recommendation', recId, `Executed recommendation action for ${recId}`);
  };

  const updateSettings = (newSettings: Partial<SettingsConfig>) => {
    const merged = { ...settings, ...newSettings };
    setSettings(merged);
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_settings`, JSON.stringify(merged));
    addAuditLog('SETTINGS_MODIFIED', 'settings', 'global', `Updated engagement weights & risk thresholds`);
    recalculateAllMetrics(members, attendance, tasks, contributions);
  };

  const updateDomainRule = (ruleId: string, threshold: number, weight: number, enabled: boolean) => {
    const updatedRules = domainRules.map(r => {
      if (r.ruleId === ruleId) {
        return { ...r, threshold, weight, enabled };
      }
      return r;
    });
    setDomainRules(updatedRules);
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_rules`, JSON.stringify(updatedRules));
    addAuditLog('DOMAIN_RULE_UPDATED', 'rule', ruleId, `Updated rule ${ruleId} threshold to ${threshold}, weight to ${weight}`);
  };

  const resetToDefaultSeed = () => {
    localStorage.clear();
    setMembers(membersData as Member[]);
    setDomains(domainsData as Domain[]);
    setDomainRules(domainRulesData as DomainRule[]);
    setProjects(projectsData as Project[]);
    setSessions(sessionsData as Session[]);
    setAttendance(attendanceData as AttendanceRecord[]);
    setTasks(tasksData as Task[]);
    setContributions(contributionsData as Contribution[]);
    setLeetcodeRecords(leetcodeData as LeetCodeRecord[]);
    setResources(resourcesData as Resource[]);
    setSettings(defaultSettings);
    setAlerts(generateSystemAlerts(membersData as Member[]));
    setRecommendations(generateActionRecommendations(membersData as Member[]));
    addAuditLog('DATABASE_RESET', 'system', 'seed', 'Reset database to pristine 120-member mock dataset.');
  };

  return (
    <DataContext.Provider value={{
      currentUser,
      setCurrentUser,
      switchRole,
      members,
      domains,
      domainRules,
      projects,
      sessions,
      attendance,
      tasks,
      contributions,
      leetcodeRecords,
      resources,
      alerts,
      recommendations,
      auditLogs,
      settings,
      clubHealth,
      markAttendance,
      batchMarkAttendance,
      createSession,
      createTask,
      submitTask,
      reviewTask,
      createContribution,
      verifyContribution,
      createProject,
      updateProjectMilestones,
      createResource,
      updateLeetCodeProgress,
      dismissAlert,
      actionRecommendation,
      updateSettings,
      updateDomainRule,
      resetToDefaultSeed,
      isFirebaseConnected,
      syncStatus
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
