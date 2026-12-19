import React, { useState, useEffect, useCallback } from 'react';
import { Menu, Search, Sun, Moon, ChevronRight } from 'lucide-react';
import { ViewMode } from './types/course';
import { getModuleById, getTopicById } from './data/modules';
import { useProgress } from './hooks/useProgress';
import { Sidebar } from './components/Sidebar';
import { SearchModal } from './components/SearchModal';
import { DashboardView } from './components/DashboardView';
import { ModulesView } from './components/ModulesView';
import { TopicView } from './components/TopicView';
import { JsPlaygroundView } from './components/JsPlaygroundView';
import { DomPlaygroundView } from './components/DomPlaygroundView';
import { EventsLabView } from './components/EventsLabView';
import { QuizView } from './components/QuizView';
import { OutputPredictorView } from './components/OutputPredictorView';
import { CodingChallengesView } from './components/CodingChallengesView';
import { FlashcardsView } from './components/FlashcardsView';
import { MockExamView } from './components/MockExamView';
import { AboutView } from './components/AboutView';

const viewLabels: Record<ViewMode, string> = {
  dashboard: 'Dashboard',
  modules: 'Course Modules',
  topic: 'Topic',
  'js-playground': 'JS Playground',
  'dom-playground': 'DOM Playground',
  'events-lab': 'Events Lab',
  quiz: 'MCQ Quiz',
  'output-predictor': 'Predict Output',
  challenges: 'Coding Challenges',
  flashcards: 'Flashcards',
  'mock-exam': 'Mock Final Exam',
  about: 'About Developer'
};

export default function App() {
  const {
    progress,
    toggleTheme,
    markTopicVisited,
    toggleTopicCompleted,
    recordQuizResult,
    toggleChallengeCompleted,
    markOutputSolved,
    setFlashcardStatus,
    recordExamAttempt,
    resetAllProgress,
    stats
  } = useProgress();

  const [currentView, setCurrentView] = useState<ViewMode>('dashboard');
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [activeModuleFilter, setActiveModuleFilter] = useState<string | null>(null);
  const [activeChallengeId, setActiveChallengeId] = useState<string | null>(null);
  const [playgroundCode, setPlaygroundCode] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNavigate = useCallback(
    (view: ViewMode, targetId?: string) => {
      if (view === 'topic' && targetId) {
        setActiveTopicId(targetId);
        markTopicVisited(targetId);
        const t = getTopicById(targetId);
        if (t) setActiveModuleFilter(t.moduleId);
      } else if (view === 'modules') {
        setActiveModuleFilter(targetId || null);
      } else if (view === 'challenges' && targetId) {
        setActiveChallengeId(targetId);
      }
      setCurrentView(view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [markTopicVisited]
  );

  const handleTryInPlayground = useCallback((code: string) => {
    setPlaygroundCode(code);
    setCurrentView('js-playground');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Global Cmd/Ctrl + K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeTopic = activeTopicId ? getTopicById(activeTopicId) : null;
  const activeTopicMod = activeTopic ? getModuleById(activeTopic.moduleId) : null;

  return (
    <div className="min-h-screen flex bg-[#f6f8fc] dark:bg-[#090e1a] text-slate-900 dark:text-slate-100">
      <Sidebar
        currentView={currentView}
        activeTopicId={activeTopicId}
        activeModuleId={activeModuleFilter}
        completedTopicIds={progress.completedTopicIds}
        onNavigate={handleNavigate}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar with Breadcrumbs, Search & Theme Toggle */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 bg-white/85 dark:bg-[#0d1322]/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/90">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
              <button
                type="button"
                onClick={() => handleNavigate('dashboard')}
                className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                CSC-352
              </button>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              {currentView === 'topic' && activeTopic && activeTopicMod ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleNavigate('modules', activeTopicMod.id)}
                    className="hidden sm:inline text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {activeTopicMod.shortTitle}
                  </button>
                  <ChevronRight className="hidden sm:inline w-4 h-4 text-slate-400 shrink-0" />
                  <span className="font-semibold text-slate-900 dark:text-white truncate">
                    {activeTopic.title}
                  </span>
                </>
              ) : (
                <span className="font-semibold text-slate-900 dark:text-white truncate">
                  {viewLabels[currentView]}
                </span>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#111827] text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search topics...</span>
              <span className="hidden md:inline font-mono text-[10px] text-slate-400 pl-1">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${progress.theme === 'dark' ? 'light' : 'dark'} mode`}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            >
              {progress.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          {currentView === 'dashboard' && (
            <DashboardView
              progress={progress}
              stats={stats}
              onNavigate={handleNavigate}
              onResetProgress={resetAllProgress}
            />
          )}

          {currentView === 'modules' && (
            <ModulesView
              key={activeModuleFilter || 'all'}
              initialModuleFilter={activeModuleFilter}
              completedTopicIds={progress.completedTopicIds}
              onOpenTopic={id => handleNavigate('topic', id)}
            />
          )}

          {currentView === 'topic' && activeTopic && (
            <TopicView
              topic={activeTopic}
              isCompleted={progress.completedTopicIds.includes(activeTopic.id)}
              onToggleCompleted={toggleTopicCompleted}
              onNavigateTopic={id => handleNavigate('topic', id)}
              onTryInPlayground={handleTryInPlayground}
              onNavigateView={v => handleNavigate(v)}
            />
          )}

          {currentView === 'js-playground' && (
            <JsPlaygroundView
              initialCode={playgroundCode}
              onClearInitialCode={() => setPlaygroundCode(null)}
            />
          )}

          {currentView === 'dom-playground' && <DomPlaygroundView />}

          {currentView === 'events-lab' && <EventsLabView />}

          {currentView === 'quiz' && (
            <QuizView
              quizHistory={progress.quizResults}
              onRecordResult={recordQuizResult}
            />
          )}

          {currentView === 'output-predictor' && (
            <OutputPredictorView
              solvedIds={progress.solvedOutputIds}
              onMarkSolved={markOutputSolved}
            />
          )}

          {currentView === 'challenges' && (
            <CodingChallengesView
              initialChallengeId={activeChallengeId}
              completedIds={progress.completedChallengeIds}
              onToggleCompleted={toggleChallengeCompleted}
            />
          )}

          {currentView === 'flashcards' && (
            <FlashcardsView
              statusMap={progress.flashcardStatus}
              onSetStatus={setFlashcardStatus}
            />
          )}

          {currentView === 'mock-exam' && (
            <MockExamView
              examHistory={progress.examHistory}
              onRecordExam={recordExamAttempt}
              onNavigate={handleNavigate}
            />
          )}

          {currentView === 'about' && <AboutView onNavigate={handleNavigate} />}
        </main>

        <footer className="px-4 sm:px-6 lg:px-8 py-5 border-t border-slate-200 dark:border-slate-800/80">
          <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              Designed &amp; Developed by Nazeer Ahmed Khaskheli | BS Computer Science | Sukkur IBA University
            </span>
            <button
              type="button"
              onClick={() => handleNavigate('about')}
              className="font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              About Developer
            </button>
          </div>
        </footer>
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
