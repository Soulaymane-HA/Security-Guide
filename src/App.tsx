import React, { useEffect, useState } from 'react';
import { BlueprintBackground } from './components/BlueprintBackground';
import { CompTiaHeader } from './components/CompTiaHeader';
import { LeftIconRail } from './components/LeftIconRail';
import { ExamFocusDock } from './components/ExamFocusDock';
import { Level2DeepDiveModal } from './components/Level2DeepDiveModal';
import { ProfMesserDrawer } from './components/ProfMesserDrawer';
import { HomeDashboard } from './components/HomeDashboard';
import { CommandSearchModal } from './components/CommandSearchModal';
import { ExamDrillModal } from './components/ExamDrillModal';
import { DeepDiveConcept } from './data/types';
import { getAdjacentObjectives, getObjectiveByCode, getStageForCode } from './data/registry';

const STORAGE_KEY = 'sy0701_mastered_v2';

function readCodeFromHash(): string | null {
  const m = window.location.hash.match(/#(?:\/|objective\/)(\d\.\d)/i);
  return m ? m[1] : null;
}

export default function App() {
  const [activeCode, setActiveCode] = useState<string>(() => readCodeFromHash() ?? '4.4');
  const [showDashboard, setShowDashboard] = useState<boolean>(() => readCodeFromHash() === null);
  const [railExpanded, setRailExpanded] = useState(false);
  const [trayOpen, setTrayOpen] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [showExamTraps, setShowExamTraps] = useState(true);
  const [activeConcept, setActiveConcept] = useState<DeepDiveConcept | null>(null);
  const [activeConceptStep, setActiveConceptStep] = useState<number>(0);
  const [drawerTab, setDrawerTab] = useState<'notes' | 'traps' | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drillOpen, setDrillOpen] = useState(false);

  const activeObjective = getObjectiveByCode(activeCode);
  const ActiveVectorStage = getStageForCode(activeObjective.code);
  const { prev: prevObjective, next: nextObjective } = getAdjacentObjectives(activeObjective.code);

  const [masteredKeys, setMasteredKeys] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as string[];
      const legacy = localStorage.getItem('sy0701_obj44_mastered_v1');
      if (legacy) {
        const ids = JSON.parse(legacy) as string[];
        return ids.map((id) => `4.4:${id}`);
      }
      return [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredKeys));
    } catch {
      // Ignore storage quota issues
    }
  }, [masteredKeys]);

  useEffect(() => {
    document.title = showDashboard
      ? 'CompTIA Security+ (SY0-701) Visual Platform — 5 Domains · 28 Objectives'
      : `Objective ${activeObjective.code}: ${activeObjective.title.replace(/^OBJECTIVE\s+\d\.\d:\s*/i, '')} — CompTIA Security+ (SY0-701)`;
  }, [showDashboard, activeObjective]);

  useEffect(() => {
    const onHash = () => {
      const code = readCodeFromHash();
      if (!code) {
        setShowDashboard(true);
        setActiveConcept(null);
        setDrawerTab(null);
        setTrayOpen(false);
        return;
      }
      setActiveCode(code);
      setActiveConcept(null);
      setActiveConceptStep(0);
      setShowDashboard(false);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleOpenHome = () => {
    window.location.hash = '#/';
    setShowDashboard(true);
    setActiveConcept(null);
    setDrawerTab(null);
    setTrayOpen(false);
  };

  const handleSelectObjective = (code: string) => {
    const obj = getObjectiveByCode(code);
    setActiveCode(obj.code);
    window.location.hash = `#/${obj.code}`;
    setActiveConcept(null);
    setActiveConceptStep(0);
    setDrawerTab(null);
    setTrayOpen(false);
    setShowDashboard(false);
  };

  const handleOpenConcept = (concept: DeepDiveConcept, initialStep = 0) => {
    setShowDashboard(false);
    setActiveConceptStep(initialStep);
    setActiveConcept(concept);
  };

  const handleMarkMasteredKey = (key: string) => {
    setMasteredKeys((prev) => (prev.includes(key) ? prev : [...prev, key]));
  };

  const handleMarkMastered = (conceptId: string) => {
    handleMarkMasteredKey(`${activeObjective.code}:${conceptId}`);
  };

  const handleJumpToConcept = (code: string, concept: DeepDiveConcept) => {
    handleSelectObjective(code);
    handleOpenConcept(concept, 0);
  };

  const handleJumpToMesserNotes = (code: string) => {
    handleSelectObjective(code);
    setDrawerTab('notes');
  };

  const activeObjMasteredIds = activeObjective.concepts
    .filter((c) => masteredKeys.includes(`${activeObjective.code}:${c.id}`))
    .map((c) => c.id);

  return (
    <div className="relative min-h-screen w-full flex flex-col">
      <BlueprintBackground animationsEnabled={animationsEnabled} />

      <LeftIconRail
        expanded={railExpanded}
        onToggleExpand={() => setRailExpanded((v) => !v)}
        activeObjective={activeObjective}
        showDashboard={showDashboard}
        onSelectObjective={handleSelectObjective}
        onOpenDashboard={handleOpenHome}
        activeConceptId={activeConcept?.id ?? null}
        onSelectConcept={(c) => handleOpenConcept(c, 0)}
        onOpenNotesDrawer={(tab) => setDrawerTab(tab)}
        masteredKeys={masteredKeys}
        showExamTraps={showExamTraps}
        onToggleExamTraps={() => setShowExamTraps((v) => !v)}
      />

      <CompTiaHeader
        objective={activeObjective}
        isHome={showDashboard}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenDrill={() => setDrillOpen(true)}
        masteredCount={activeObjMasteredIds.length}
        totalCount={activeObjective.concepts.length}
      />

      <main className="relative z-10 flex-1 pl-[54px] pr-2 sm:pr-4 flex flex-col justify-center">
        {showDashboard ? (
          <HomeDashboard
            masteredKeys={masteredKeys}
            activeCode={activeObjective.code}
            onSelectObjective={handleSelectObjective}
            onCloseDashboard={() => handleSelectObjective(activeObjective.code)}
            onOpenDrill={() => setDrillOpen(true)}
          />
        ) : (
          <ActiveVectorStage
            key={activeObjective.code}
            onSelectConcept={handleOpenConcept}
            animationsEnabled={animationsEnabled}
            showExamTraps={showExamTraps}
            masteredIds={activeObjMasteredIds}
          />
        )}
      </main>

      <ExamFocusDock
        objective={activeObjective}
        prevObjective={prevObjective}
        nextObjective={nextObjective}
        onSelectObjective={handleSelectObjective}
        trayOpen={trayOpen}
        onToggleTray={() => setTrayOpen((v) => !v)}
        onOpenRail={() => setRailExpanded((v) => !v)}
        onOpenDashboard={handleOpenHome}
        showExamTraps={showExamTraps}
        onToggleExamTraps={() => setShowExamTraps((v) => !v)}
        animationsEnabled={animationsEnabled}
        onToggleAnimations={() => setAnimationsEnabled((v) => !v)}
        onSelectConcept={(c) => handleOpenConcept(c, 0)}
      />

      <Level2DeepDiveModal
        objectiveCode={activeObjective.code}
        concept={activeConcept}
        initialStep={activeConceptStep}
        onClose={() => setActiveConcept(null)}
        onMarkMastered={handleMarkMastered}
        isMastered={activeConcept ? activeObjMasteredIds.includes(activeConcept.id) : false}
      />

      <ProfMesserDrawer
        objective={activeObjective}
        openTab={drawerTab}
        onChangeTab={(tab) => setDrawerTab(tab)}
        onClose={() => setDrawerTab(null)}
        onSelectConcept={(c) => handleOpenConcept(c, 0)}
      />

      <CommandSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onJumpToObjective={handleSelectObjective}
        onJumpToConcept={handleJumpToConcept}
        onJumpToMesserNotes={handleJumpToMesserNotes}
      />

      <ExamDrillModal
        open={drillOpen}
        onClose={() => setDrillOpen(false)}
        masteredKeys={masteredKeys}
        onMarkMasteredKey={handleMarkMasteredKey}
      />
    </div>
  );
}
