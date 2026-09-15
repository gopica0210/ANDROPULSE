import React, { useState } from 'react';
import { DataProvider, useData } from './services/dataStore';
import { Navbar } from './components/layout/Navbar';
import { Sidebar, TabType } from './components/layout/Sidebar';
import { ClubOverviewPage } from './pages/ClubOverviewPage';
import { ClubHealthPage } from './pages/ClubHealthPage';
import { DomainsPage } from './pages/DomainsPage';
import { MembersPage } from './pages/MembersPage';
import { SessionsPage } from './pages/SessionsPage';
import { TasksPage } from './pages/TasksPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContributionsPage } from './pages/ContributionsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { AlertsPage } from './pages/AlertsPage';
import { PulseGuardPage } from './pages/PulseGuardPage';
import { PredictionsPage } from './pages/PredictionsPage';
import { ActionCenterPage } from './pages/ActionCenterPage';
import { RecognitionPage } from './pages/RecognitionPage';
import { AskClubPulsePage } from './pages/AskClubPulsePage';
import { SettingsPage } from './pages/SettingsPage';
import { MemberDashboardPage } from './pages/MemberDashboardPage';
import { TechLeetCodeTracker } from './components/leetcode/TechLeetCodeTracker';
import { PulseGuardModal } from './components/intelligence/PulseGuardModal';
import { evaluatePulseGuard } from './intelligence/pulseGuard';
import { PulseGuardEvaluation } from './types';

const MainApp: React.FC = () => {
  const { currentUser, members } = useData();

  // Tab State
  const [activeTab, setActiveTab] = useState<TabType>(() => {
    return currentUser.role === 'Member' ? 'member-dashboard' : 'overview';
  });

  const [selectedDomainId, setSelectedDomainId] = useState<string>(currentUser.domainId || 'tech');
  const [selectedMemberId, setSelectedMemberId] = useState<string>(currentUser.memberId || 'M001');

  // PulseGuard Global Modal
  const [isPulseGuardModalOpen, setIsPulseGuardModalOpen] = useState(false);
  const [globalEvaluation, setGlobalEvaluation] = useState<PulseGuardEvaluation | null>(null);

  const handleOpenPulseGuard = (memberId?: string) => {
    const targetMember = memberId ? members.find(m => m.memberId === memberId) : members[0];
    if (targetMember) {
      setGlobalEvaluation(evaluatePulseGuard(targetMember));
      setIsPulseGuardModalOpen(true);
    }
  };

  const handleSearchSelect = (memberId: string) => {
    setSelectedMemberId(memberId);
    setActiveTab('members');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070a11] text-slate-100 font-sans selection:bg-blue-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar 
        onSearchSelect={handleSearchSelect}
        onOpenPulseGuard={() => handleOpenPulseGuard(selectedMemberId)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          selectedDomainId={selectedDomainId}
          setSelectedDomainId={setSelectedDomainId}
          selectedMemberId={selectedMemberId}
          setSelectedMemberId={setSelectedMemberId}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto w-full">
          {activeTab === 'overview' && (
            <ClubOverviewPage
              onNavigateTab={(tab) => setActiveTab(tab)}
              onSelectDomain={(id) => setSelectedDomainId(id)}
              onSelectMember={(id) => setSelectedMemberId(id)}
              onOpenPulseGuard={handleOpenPulseGuard}
            />
          )}

          {activeTab === 'club-health' && (
            <ClubHealthPage
              onSelectDomain={(id) => setSelectedDomainId(id)}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'domains' && (
            <DomainsPage
              selectedDomainId={selectedDomainId}
              setSelectedDomainId={setSelectedDomainId}
              onSelectMember={(id) => setSelectedMemberId(id)}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'members' && (
            <MembersPage
              selectedMemberId={selectedMemberId}
              setSelectedMemberId={setSelectedMemberId}
              onOpenPulseGuard={handleOpenPulseGuard}
            />
          )}

          {activeTab === 'sessions' && (
            <SessionsPage
              onSelectDomain={(id) => setSelectedDomainId(id)}
            />
          )}

          {activeTab === 'tasks' && (
            <TasksPage />
          )}

          {activeTab === 'projects' && (
            <ProjectsPage
              onSelectMember={(id) => {
                setSelectedMemberId(id);
                setActiveTab('members');
              }}
              onSelectDomain={(id) => {
                setSelectedDomainId(id);
                setActiveTab('domains');
              }}
            />
          )}

          {activeTab === 'contributions' && (
            <ContributionsPage
              onSelectMember={(id) => {
                setSelectedMemberId(id);
                setActiveTab('members');
              }}
            />
          )}

          {activeTab === 'resources' && (
            <ResourcesPage />
          )}

          {activeTab === 'alerts' && (
            <AlertsPage
              onSelectMember={(id) => {
                setSelectedMemberId(id);
                setActiveTab('members');
              }}
              onSelectDomain={(id) => {
                setSelectedDomainId(id);
                setActiveTab('domains');
              }}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'pulseguard' && (
            <PulseGuardPage
              onSelectMember={(id) => {
                setSelectedMemberId(id);
                setActiveTab('members');
              }}
            />
          )}

          {activeTab === 'predictions' && (
            <PredictionsPage />
          )}

          {activeTab === 'action-center' && (
            <ActionCenterPage
              onSelectMember={(id) => {
                setSelectedMemberId(id);
                setActiveTab('members');
              }}
              onSelectDomain={(id) => {
                setSelectedDomainId(id);
                setActiveTab('domains');
              }}
            />
          )}

          {activeTab === 'recognition' && (
            <RecognitionPage
              onSelectMember={(id) => {
                setSelectedMemberId(id);
                setActiveTab('members');
              }}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'ask-clubpulse' && (
            <AskClubPulsePage
              onSelectMember={(id) => {
                setSelectedMemberId(id);
                setActiveTab('members');
              }}
              onSelectDomain={(id) => {
                setSelectedDomainId(id);
                setActiveTab('domains');
              }}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsPage />
          )}

          {activeTab === 'member-dashboard' && (
            <MemberDashboardPage
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'leetcode' && (
            <div className="space-y-6 animate-fade-in pb-12">
              <TechLeetCodeTracker />
            </div>
          )}
        </main>
      </div>

      {/* Global PulseGuard Modal */}
      <PulseGuardModal
        evaluation={globalEvaluation}
        isOpen={isPulseGuardModalOpen}
        onClose={() => setIsPulseGuardModalOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <DataProvider>
      <MainApp />
    </DataProvider>
  );
}

export default App;
