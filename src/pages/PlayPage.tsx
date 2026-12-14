import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  CONCEPT_FLASHCARDS,
  MYTH_VS_FACT,
  QUIZZES,
  TIMELINE_EVENTS,
} from '../data/play';
import { scoreQuiz } from '../utils/editorialLogic';
import { trackQuizComplete } from '../utils/analytics';
import { useApp } from '../context/AppContext';
import type { TimelineEvent } from '../types/editorial';
import { GraphicPatternBand } from '../components/GraphicAccents';
import { InlineRedditJoke } from '../components/InlineRedditJoke';
import { CURATED_REDDIT_JOKES } from '../data/redditJokes';

type PlayTab = 'quizzes' | 'myths' | 'timelines' | 'flashcards';

interface PlayPageProps {
  initialTab?: PlayTab;
  onNavigate: (path: string) => void;
}

export function PlayPage({ initialTab = 'quizzes', onNavigate }: PlayPageProps) {
  const { quizAttempts, recordQuizAttempt } = useApp();
  const [activeTab, setActiveTab] = useState<PlayTab>(initialTab);

  const [selectedQuizId, setSelectedQuizId] = useState<string>(QUIZZES[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const [mythVotes, setMythVotes] = useState<Record<string, boolean>>({});

  const [selectedEra, setSelectedEra] = useState<TimelineEvent['era']>('Constitutional India');
  const [selectedTimelineId, setSelectedTimelineId] = useState<string>(TIMELINE_EVENTS[0].id);

  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const activeQuiz = QUIZZES.find((q) => q.id === selectedQuizId) ?? QUIZZES[0];
  const answeredCount = activeQuiz.questions.filter((q) => answers[q.id] !== undefined).length;
  const allAnswered = answeredCount === activeQuiz.questions.length;
  const quizResult = scoreQuiz(activeQuiz, answers);

  const handleSelectQuiz = (id: string) => {
    setSelectedQuizId(id);
    setAnswers({});
    setQuizSubmitted(false);
  };

  const handleSubmitQuiz = async () => {
    setQuizSubmitted(true);
    trackQuizComplete(activeQuiz.id, quizResult.correctCount, quizResult.totalQuestions);
    await recordQuizAttempt(
      activeQuiz.id,
      activeQuiz.title,
      quizResult.correctCount,
      quizResult.totalQuestions
    );
  };

  const eraEvents = TIMELINE_EVENTS.filter((e) => e.era === selectedEra);
  const activeEvent = eraEvents.find((e) => e.id === selectedTimelineId) ?? eraEvents[0];

  const currentCard = CONCEPT_FLASHCARDS[cardIndex];

  const mythCorrectCount = MYTH_VS_FACT.filter(
    (item) => mythVotes[item.id] !== undefined && mythVotes[item.id] === item.isFact
  ).length;
  const mythAnsweredCount = Object.keys(mythVotes).length;

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Bright Yellow + Near-Black Header */}
      <header className="bg-[#E9E900] text-[#111618] border-2 border-[#111618] zine-shadow overflow-hidden">
        <GraphicPatternBand
          pattern="zigzag"
          primaryHex="#111618"
          secondaryHex="#E9E900"
          className="w-full h-11 border-b-2 border-[#111618]"
        />
        <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#111618]/80 mb-2">
              PLAY.exe · INTERACTIVE KNOWLEDGE ARENA
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#111618]">
              Test your mental models.
            </h1>
            <p className="mt-3 text-base text-[#111618]/85 leading-relaxed">
              No trick questions, no boring trivia drills—just cognitive biases, constitutional landmarks, political philosophy, myth checks, historical timelines, and flashcards that make concepts stick.
            </p>
          </div>

          {quizAttempts.length > 0 && (
            <div className="bg-[#FAF7F0] text-[#111618] border-2 border-[#111618] px-5 py-3.5 text-xs">
              <p className="font-mono text-[#525960] mb-1">RECENT SCORE RECORD</p>
              <p className="font-display font-bold tabular-nums">
                {quizAttempts[0].quizTitle}: {quizAttempts[0].score}/{quizAttempts[0].totalQuestions}
              </p>
            </div>
          )}
        </div>
      </header>

      {/* r/Jokes Brain Warm-up before quizzes & flashcards */}
      <InlineRedditJoke
        jokes={CURATED_REDDIT_JOKES}
        accentHex="#E9E900"
        label="r/Jokes BRAIN WARM-UP · LAUGH BEFORE THE QUIZ"
        variant="banner"
        onNavigate={onNavigate}
      />

      {/* Mode Switcher Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="PLAY.exe activities">
        {[
          { id: 'quizzes', label: 'Knowledge Quizzes (4)', hex: '#E9E900' },
          { id: 'myths', label: 'Myth vs Fact', hex: '#F78C80' },
          { id: 'timelines', label: 'Interactive Timelines', hex: '#00D6F0' },
          { id: 'flashcards', label: 'Concept Flashcards', hex: '#C69CE3' },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id as PlayTab)}
              style={active ? { backgroundColor: tab.hex, color: '#111618' } : undefined}
              className={`px-4 py-2.5 text-xs font-display font-bold border-2 transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#111618] zine-shadow-sm'
                  : 'bg-white dark:bg-[#171A20] text-[#2A3036] dark:text-[#C5CBD2] border-[#111618]/20 dark:border-[#F6F3EB]/18 hover:border-[#111618] dark:hover:border-[#E9E900]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: MULTIPLE-CHOICE QUIZZES */}
      {activeTab === 'quizzes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs text-[#525960] dark:text-[#A1A6AF]">SELECT A CHALLENGE</p>
            {QUIZZES.map((quiz) => {
              const selected = quiz.id === activeQuiz.id;
              return (
                <button
                  key={quiz.id}
                  type="button"
                  onClick={() => handleSelectQuiz(quiz.id)}
                  className={`w-full text-left p-5 border-2 transition-colors ${
                    selected
                      ? 'bg-[#111618] text-[#FAF7F0] border-[#111618] zine-shadow-sm dark:bg-[#E9E900] dark:text-[#111618]'
                      : 'bg-white dark:bg-[#171A20] text-[#111618] dark:text-[#F6F3EB] border-[#111618]/18 dark:border-[#F6F3EB]/16 hover:border-[#111618] dark:hover:border-[#E9E900]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono opacity-80 mb-1">
                    <span>{quiz.department.toUpperCase()}.exe</span>
                    <span className="tabular-nums">{quiz.questions.length} Qs · {quiz.difficulty}</span>
                  </div>
                  <p className="font-serif text-xl">{quiz.title}</p>
                  <p className="mt-1.5 text-xs opacity-80 leading-relaxed">{quiz.description}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm p-6 sm:p-8 space-y-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#111618]/14 dark:border-[#F6F3EB]/14">
              <div>
                <h2 className="font-serif text-3xl text-[#111618] dark:text-[#F6F3EB]">
                  {activeQuiz.title}
                </h2>
                <p className="mt-1 text-sm text-[#525960] dark:text-[#A1A6AF]">
                  {activeQuiz.description}
                </p>
              </div>
              <span className="font-mono text-xs text-[#525960] dark:text-[#A1A6AF] tabular-nums">
                {answeredCount}/{activeQuiz.questions.length} answered
              </span>
            </div>

            <div className="space-y-8">
              {activeQuiz.questions.map((q, qIdx) => {
                const chosen = answers[q.id];
                const revealed = chosen !== undefined;
                return (
                  <fieldset key={q.id} className="space-y-3 pb-7 border-b border-[#111618]/12 dark:border-[#F6F3EB]/12 last:border-b-0">
                    <legend className="text-base font-medium leading-relaxed text-[#111618] dark:text-[#F6F3EB]">
                      <span className="font-mono text-xs font-bold text-[#2128B4] dark:text-[#E9E900] mr-2">
                        Q{qIdx + 1}.
                      </span>
                      {q.prompt}
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {q.options.map((option, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        let style =
                          'border-[#111618]/20 dark:border-[#F6F3EB]/18 bg-[#FAF7F0] dark:bg-[#101216] hover:border-[#111618] dark:hover:border-[#E9E900]';
                        if (revealed) {
                          if (isCorrect) {
                            style =
                              'border-[#264942] dark:border-[#C6F963] bg-[#EFFCE0] dark:bg-[#264942]/45 text-[#111618] dark:text-[#F6F3EB]';
                          } else if (isPicked && !isCorrect) {
                            style =
                              'border-[#4D0F1E] dark:border-[#F78C80] bg-[#FDEEEB] dark:bg-[#4D0F1E]/45 text-[#111618] dark:text-[#F6F3EB]';
                          } else {
                            style =
                              'border-[#111618]/10 dark:border-[#F6F3EB]/10 opacity-55';
                          }
                        }
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              if (!revealed) {
                                setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                              }
                            }}
                            className={`text-left px-4 py-3 text-sm border-2 transition-colors flex items-center justify-between gap-2 ${style}`}
                          >
                            <span>{option}</span>
                            {revealed && isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-[#1D4B41] dark:text-[#C6F963] shrink-0" />
                            )}
                            {revealed && isPicked && !isCorrect && (
                              <XCircle className="w-4 h-4 text-[#8E2A0B] dark:text-[#F78C80] shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {revealed && (
                      <div className="mt-3 p-4 bg-[#E5F9FC] dark:bg-[#2128B4]/25 border border-[#111618]/15 dark:border-[#00D6F0]/30 text-xs leading-relaxed text-[#111618] dark:text-[#F6F3EB]">
                        <span className="font-mono font-bold text-[#2128B4] dark:text-[#00D6F0] mr-2">
                          {chosen === q.correctIndex ? 'CORRECT' : 'EXPLANATION'} · {q.conceptTag}:
                        </span>
                        {q.explanation}
                      </div>
                    )}
                  </fieldset>
                );
              })}
            </div>

            <div className="pt-5 border-t border-[#111618]/15 dark:border-[#F6F3EB]/15 flex flex-wrap items-center justify-between gap-4">
              {quizSubmitted ? (
                <div className="space-y-1">
                  <p className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB] tabular-nums">
                    Final Score: {quizResult.correctCount} / {quizResult.totalQuestions} ({quizResult.percentage}%)
                  </p>
                  <p className="text-sm text-[#373E45] dark:text-[#C5CBD2]">{quizResult.verdict}</p>
                </div>
              ) : (
                <p className="text-xs font-mono text-[#525960] dark:text-[#A1A6AF]">
                  {allAnswered
                    ? 'All questions answered — record your score.'
                    : 'Answer every question above to unlock your verdict.'}
                </p>
              )}

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border-2 border-[#111618]/25 dark:border-[#F6F3EB]/25 text-xs font-display font-bold hover:border-[#111618] dark:hover:border-[#E9E900]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Quiz</span>
                </button>
                {!quizSubmitted && (
                  <button
                    type="button"
                    disabled={!allAnswered}
                    onClick={() => void handleSubmitQuiz()}
                    className="px-5 py-2.5 bg-[#E9E900] text-[#111618] border-2 border-[#111618] text-xs font-display font-bold disabled:opacity-40"
                  >
                    Save &amp; See Verdict
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MYTH VS FACT */}
      {activeTab === 'myths' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FDEEEB] dark:bg-[#252038] border-2 border-[#111618] dark:border-[#F78C80]/35 px-5 py-4">
            <p className="text-sm text-[#111618] dark:text-[#F6F3EB]">
              Decide whether each popular claim is a <strong>Fact</strong> or a <strong>Myth</strong>.
            </p>
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="tabular-nums">
                Score: {mythCorrectCount}/{mythAnsweredCount} verified
              </span>
              {mythAnsweredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setMythVotes({})}
                  className="text-[#8E2A0B] dark:text-[#F78C80] font-semibold hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MYTH_VS_FACT.map((item) => {
              const vote = mythVotes[item.id];
              const answered = vote !== undefined;
              const gotRight = answered && vote === item.isFact;

              return (
                <article
                  key={item.id}
                  className="bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 zine-shadow-sm p-6 flex flex-col justify-between space-y-5"
                >
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-[#6422C9] dark:text-[#F46CE8] mb-2">
                      {item.department.toUpperCase()}.exe · CLAIM VERIFICATION
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#111618] dark:text-[#F6F3EB] leading-snug">
                      “{item.statement}”
                    </h3>
                  </div>

                  {!answered ? (
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setMythVotes((prev) => ({ ...prev, [item.id]: true }))}
                        className="py-3 bg-[#EFFCE0] dark:bg-[#264942]/45 border-2 border-[#111618] dark:border-[#C6F963]/50 text-sm font-display font-bold text-[#1D4B41] dark:text-[#C6F963] hover:bg-[#C6F963] hover:text-[#111618] transition-colors"
                      >
                        Fact
                      </button>
                      <button
                        type="button"
                        onClick={() => setMythVotes((prev) => ({ ...prev, [item.id]: false }))}
                        className="py-3 bg-[#FDEEEB] dark:bg-[#4D0F1E]/45 border-2 border-[#111618] dark:border-[#F78C80]/50 text-sm font-display font-bold text-[#8E2A0B] dark:text-[#F78C80] hover:bg-[#F78C80] hover:text-[#111618] transition-colors"
                      >
                        Myth
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 bg-[#FAF7F0] dark:bg-[#101216] border border-[#111618]/20 dark:border-[#F6F3EB]/15 space-y-2 text-xs leading-relaxed">
                      <p className="font-mono font-bold text-[#1D4B41] dark:text-[#C6F963]">
                        VERDICT: {item.verdictLabel} · {gotRight ? 'You nailed it' : 'Not quite'}
                      </p>
                      <p className="text-[#111618] dark:text-[#F6F3EB]">{item.explanation}</p>
                      <p className="text-[#525960] dark:text-[#A1A6AF] italic">Source: {item.source}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: INTERACTIVE TIMELINES */}
      {activeTab === 'timelines' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {(['Constitutional India', 'Cold War & Global Order', 'Internet & AI History'] as const).map(
              (era) => (
                <button
                  key={era}
                  type="button"
                  onClick={() => {
                    setSelectedEra(era);
                    const first = TIMELINE_EVENTS.find((e) => e.era === era);
                    if (first) setSelectedTimelineId(first.id);
                  }}
                  className={`px-4 py-2 text-xs font-display font-bold border-2 transition-colors ${
                    selectedEra === era
                      ? 'bg-[#2128B4] text-white border-[#111618] dark:bg-[#00D6F0] dark:text-[#111618]'
                      : 'bg-white dark:bg-[#171A20] border-[#111618]/20 dark:border-[#F6F3EB]/18 text-[#111618] dark:text-[#F6F3EB]'
                  }`}
                >
                  {era}
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              {eraEvents.map((ev) => {
                const isSelected = activeEvent?.id === ev.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setSelectedTimelineId(ev.id)}
                    className={`w-full text-left p-4 border-2 transition-colors flex items-baseline gap-4 ${
                      isSelected
                        ? 'bg-[#00D6F0] text-[#111618] border-[#111618] zine-shadow-sm'
                        : 'bg-white dark:bg-[#171A20] border-[#111618]/18 dark:border-[#F6F3EB]/16 hover:border-[#111618] dark:hover:border-[#00D6F0]'
                    }`}
                  >
                    <span className="font-mono text-sm font-bold tabular-nums shrink-0 w-16">
                      {ev.year}
                    </span>
                    <span className="font-display text-sm font-semibold">{ev.title}</span>
                  </button>
                );
              })}
            </div>

            {activeEvent && (
              <div className="lg:col-span-7 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#00D6F0]/30 zine-shadow-sm p-8 space-y-5">
                <p className="font-mono text-xs font-bold text-[#2128B4] dark:text-[#00D6F0] tabular-nums">
                  {activeEvent.era.toUpperCase()} · {activeEvent.year}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#111618] dark:text-[#F6F3EB]">
                  {activeEvent.title}
                </h2>
                <p className="text-base leading-relaxed text-[#2A3036] dark:text-[#E5E2D9]">
                  {activeEvent.summary}
                </p>
                <div className="p-5 bg-[#E5F9FC] dark:bg-[#2128B4]/30 border border-[#111618]/15 dark:border-[#00D6F0]/30 space-y-1.5">
                  <p className="font-mono text-[11px] font-bold text-[#2128B4] dark:text-[#00D6F0]">
                    WHY IT STILL MATTERS TODAY
                  </p>
                  <p className="text-sm leading-relaxed text-[#111618] dark:text-[#F6F3EB]">
                    {activeEvent.whyItMattersToday}
                  </p>
                </div>
                {activeEvent.relatedSlug && (
                  <button
                    type="button"
                    onClick={() => onNavigate(`/article/${activeEvent.relatedSlug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
                  >
                    <span>Read the connected GYAAN.exe essay</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: CONCEPT FLASHCARDS */}
      {activeTab === 'flashcards' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-[#525960] dark:text-[#A1A6AF]">
            <span className="tabular-nums">
              CARD {cardIndex + 1} OF {CONCEPT_FLASHCARDS.length}
            </span>
            <span>{currentCard.discipline.toUpperCase()}</span>
          </div>

          <div className="perspective-1200">
            <button
              type="button"
              onClick={() => setCardFlipped((prev) => !prev)}
              aria-pressed={cardFlipped}
              className="w-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2128B4]"
            >
              <div className={`grid grid-cols-1 flip-card-3d ${cardFlipped ? 'is-flipped' : ''}`}>
                {/* FRONT FACE */}
                <div
                  aria-hidden={cardFlipped}
                  className="col-start-1 row-start-1 backface-hidden bg-[#F4ECFA] dark:bg-[#26165C]/45 border-2 border-[#111618] dark:border-[#C69CE3]/45 zine-shadow p-8 sm:p-12 min-h-[320px] flex flex-col justify-between"
                >
                  <span className="font-mono text-xs font-bold text-[#47259B] dark:text-[#C69CE3]">
                    FRONT · CLICK TO FLIP IN 3D
                  </span>
                  <div className="my-6 space-y-3">
                    <h2 className="font-serif text-4xl sm:text-5xl text-[#111618] dark:text-[#F6F3EB]">
                      {currentCard.term}
                    </h2>
                    <p className="text-lg text-[#2A3036] dark:text-[#D9D0EA] leading-relaxed">
                      {currentCard.oneLineHook}
                    </p>
                  </div>
                  <span className="text-xs font-display font-bold text-[#47259B] dark:text-[#E9E900]">
                    Tap card to flip →
                  </span>
                </div>

                {/* BACK FACE */}
                <div
                  aria-hidden={!cardFlipped}
                  className="col-start-1 row-start-1 backface-hidden rotate-y-180 bg-[#FFFDF4] dark:bg-[#1A1328] border-2 border-[#111618] dark:border-[#E9E900]/45 zine-shadow p-8 sm:p-12 min-h-[320px] flex flex-col justify-between"
                >
                  <span className="font-mono text-xs font-bold text-[#47259B] dark:text-[#E9E900]">
                    EXPLANATION · {currentCard.term.toUpperCase()}
                  </span>
                  <div className="my-4 space-y-4">
                    <p className="text-base leading-relaxed text-[#111618] dark:text-[#F6F3EB]">
                      {currentCard.explanation}
                    </p>
                    <div className="p-4 bg-white dark:bg-[#101216] text-sm border-2 border-[#111618] dark:border-[#C69CE3]/30">
                      <span className="font-mono text-[11px] font-bold text-[#6422C9] dark:text-[#C69CE3] block mb-1">
                        INDIAN EXAMPLE
                      </span>
                      <span className="text-[#111618] dark:text-[#F6F3EB]">
                        {currentCard.indianExample}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#525960] dark:text-[#C69CE3]">
                    Click card to flip back ↻
                  </span>
                </div>
              </div>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCardFlipped(false);
                  setCardIndex((prev) => (prev === 0 ? CONCEPT_FLASHCARDS.length - 1 : prev - 1));
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/25 text-xs font-display font-bold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCardFlipped(false);
                  setCardIndex((prev) => (prev + 1) % CONCEPT_FLASHCARDS.length);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#111618] text-[#E9E900] dark:bg-[#E9E900] dark:text-[#111618] border-2 border-[#111618] text-xs font-display font-bold"
              >
                <span>Next Card</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {currentCard.relatedSlug && (
              <button
                type="button"
                onClick={() => onNavigate(`/article/${currentCard.relatedSlug}`)}
                className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
              >
                <span>Read full essay</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
