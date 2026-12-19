import React, { useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Code2,
  MousePointerClick,
  Zap,
  HelpCircle,
  Terminal,
  Trophy,
  Layers,
  GraduationCap,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  X,
  Info
} from 'lucide-react';
import { ViewMode } from '../types/course';
import { courseModules, topicsByModule } from '../data/modules';

interface SidebarProps {
  currentView: ViewMode;
  activeTopicId: string | null;
  activeModuleId: string | null;
  completedTopicIds: string[];
  onNavigate: (view: ViewMode, targetId?: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const navItems: { view: ViewMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { view: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { view: 'modules', label: 'Course Modules', icon: BookOpen },
  { view: 'js-playground', label: 'JS Playground', icon: Code2 },
  { view: 'dom-playground', label: 'DOM Playground', icon: MousePointerClick },
  { view: 'events-lab', label: 'Events Lab', icon: Zap },
  { view: 'quiz', label: 'MCQ Quiz', icon: HelpCircle },
  { view: 'output-predictor', label: 'Predict Output', icon: Terminal },
  { view: 'challenges', label: 'Coding Challenges', icon: Trophy },
  { view: 'flashcards', label: 'Flashcards', icon: Layers },
  { view: 'mock-exam', label: 'Mock Final Exam', icon: GraduationCap },
  { view: 'about', label: 'About Developer', icon: Info }
];

export function Sidebar({
  currentView,
  activeTopicId,
  activeModuleId,
  completedTopicIds,
  onNavigate,
  mobileOpen,
  onCloseMobile
}: SidebarProps) {
  const [expandedModId, setExpandedModId] = useState<string | null>(activeModuleId || 'mod-1');

  const handleSelect = (view: ViewMode, targetId?: string) => {
    onNavigate(view, targetId);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-[#0d1322] border-r border-slate-200 dark:border-slate-800/90">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200 dark:border-slate-800/90 shrink-0">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-2.5 text-left cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
            W
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap truncate">
              Web Engineering Mastery
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
              CSC-352 Final Prep
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto thin-scroll px-3 py-4 space-y-6">
        <nav aria-label="Main navigation" className="space-y-0.5">
          <div className="px-3 pb-2 text-[11px] font-semibold tracking-wide text-slate-400 dark:text-slate-500">
            Workspace
          </div>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive =
              currentView === item.view ||
              (item.view === 'modules' && currentView === 'topic');
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleSelect(item.view)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Course Syllabus Tree */}
        <div>
          <div className="px-3 pb-2 text-[11px] font-semibold tracking-wide text-slate-400 dark:text-slate-500">
            CSC-352 Syllabus
          </div>
          <div className="space-y-1">
            {courseModules.map(mod => {
              const modTopics = topicsByModule[mod.id] || [];
              const doneCount = modTopics.filter(t => completedTopicIds.includes(t.id)).length;
              const isExpanded = expandedModId === mod.id;

              return (
                <div key={mod.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedModId(isExpanded ? null : mod.id)}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-[13px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {isExpanded ? (
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                      <span className="truncate">
                        {mod.number}. {mod.shortTitle}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                      {doneCount}/{modTopics.length}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="ml-4 pl-2 border-l border-slate-200 dark:border-slate-800 mt-0.5 space-y-0.5">
                      {modTopics.map(topic => {
                        const completed = completedTopicIds.includes(topic.id);
                        const active = currentView === 'topic' && activeTopicId === topic.id;
                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => handleSelect('topic', topic.id)}
                            className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-left text-xs transition-colors cursor-pointer ${
                              active
                                ? 'bg-indigo-50 text-indigo-700 font-semibold dark:bg-indigo-500/15 dark:text-indigo-300'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/70 dark:hover:bg-slate-800/50'
                            }`}
                          >
                            {completed ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            ) : (
                              <span className="w-3.5 text-[10px] text-slate-400 tabular-nums shrink-0 text-center">
                                {topic.order}
                              </span>
                            )}
                            <span className="truncate">{topic.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-3 border-t border-slate-200 dark:border-slate-800/90 shrink-0">
        <button
          type="button"
          onClick={() => handleSelect('about')}
          className={`w-full flex items-center gap-3 p-2 rounded-xl text-left transition-colors cursor-pointer ${
            currentView === 'about'
              ? 'bg-indigo-50 dark:bg-indigo-500/15'
              : 'hover:bg-slate-100 dark:hover:bg-slate-800/70'
          }`}
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
            NA
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
              Nazeer Ahmed Khaskheli
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              BS CS · Sukkur IBA
            </div>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-[272px] shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-[280px] max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
