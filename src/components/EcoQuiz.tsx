import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, Check, X, Award, Sparkles, RefreshCw } from 'lucide-react';
import { QuizQuestion, Badge, UserProfile } from '../types';

interface EcoQuizProps {
  questions: QuizQuestion[];
  badges: Badge[];
  userProfile: UserProfile;
  onAnswerCorrect: (xpReward: number, badgeIdToUnlock?: string) => void;
  onResetQuiz: () => void;
  answeredQuestions: string[]; // List of question IDs answered in this session
}

export const EcoQuiz: React.FC<EcoQuizProps> = ({
  questions,
  badges,
  userProfile,
  onAnswerCorrect,
  onResetQuiz,
  answeredQuestions
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; explanation: string } | null>(null);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const isQuestionAnswered = answeredQuestions.includes(currentQuestion?.id);

  const handleOptionSelect = (optionIndex: number) => {
    if (isSubmitted || isQuestionAnswered) return;
    setSelectedOption(optionIndex);
  };

  const handleAnswerSubmit = () => {
    if (selectedOption === null || isSubmitted) return;

    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    setIsSubmitted(true);
    setFeedback({
      isCorrect,
      explanation: currentQuestion.explanation
    });

    if (isCorrect) {
      onAnswerCorrect(currentQuestion.xpReward, currentQuestion.badgeToUnlock);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setFeedback(null);
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setFeedback(null);
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  return (
    <div className="space-y-6" id="digital-quiz-container">
      {/* Top Header Badge Progress - Styled with Natural Tones */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Quiz Progress Status */}
        <div className="bg-white border border-moss rounded-2xl p-4 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono tracking-wider text-earth/50 block font-bold">Perguntas Respondidas</span>
            <span className="text-xl font-bold font-mono text-earth">{answeredQuestions.length} / {totalQuestions}</span>
          </div>
          <div className="p-2.5 bg-clay rounded-xl border border-moss text-forest">
            <HelpCircle className="w-5 h-5" />
          </div>
        </div>

        {/* Badges unlocked */}
        <div className="bg-white border border-moss rounded-2xl p-4 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono tracking-wider text-earth/50 block font-bold">Selos de Atitude</span>
            <span className="text-xl font-bold font-mono text-earth">
              {badges.filter(b => b.unlocked).length} / {badges.length}
            </span>
          </div>
          <div className="p-2.5 bg-clay rounded-xl border border-moss text-wood">
            <Award className="w-5 h-5" />
          </div>
        </div>

        {/* Score XP */}
        <div className="bg-white border border-moss rounded-2xl p-4 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono tracking-wider text-earth/50 block font-bold">Créditos de Aprendizado</span>
            <span className="text-xl font-bold font-mono text-forest">+{userProfile.xp} XP</span>
          </div>
          <div className="p-2.5 bg-clay rounded-xl border border-moss text-sage">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl sm:rounded-3xl border border-moss p-4 sm:p-6 space-y-4 sm:space-y-6 relative overflow-hidden">
        {totalQuestions === 0 ? (
          <div className="text-center py-12 text-earth/70">Nenhum questionário disponível no momento.</div>
        ) : (
          <div className="space-y-6">
            {/* Header progress line */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-clay pb-4 gap-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-wood bg-clay px-2.5 py-1 rounded-md uppercase tracking-wider font-mono border border-moss">
                  Pergunta {currentQuestionIndex + 1} de {totalQuestions}
                </span>
                <h3 className="text-earth font-serif font-bold text-sm sm:text-base mt-2">Tecnologia, Soluções & Ecologia Humana</h3>
              </div>
              <div className="text-xs font-mono self-start sm:self-auto">
                {isQuestionAnswered ? (
                  <span className="text-forest bg-clay border border-moss px-2.5 py-1 rounded-lg font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Concluído
                  </span>
                ) : (
                  <span className="text-wood bg-clay border border-moss px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 flex-row">
                    <span className="w-1.5 h-1.5 bg-wood rounded-full animate-pulse inline-block"></span> Responder
                  </span>
                )}
              </div>
            </div>

            {/* Question Text */}
            <h2 className="text-sm sm:text-lg font-serif font-bold text-earth leading-snug">
              {currentQuestion.question}
            </h2>

            {/* Options List */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                let optionStyle = 'border-moss hover:border-sage hover:bg-clay/40 bg-white text-earth';
                
                if (isSubmitted || isQuestionAnswered) {
                  const isCorrectAnswer = index === currentQuestion.correctAnswer;
                  const isUserSelection = index === selectedOption;
                  
                  if (isCorrectAnswer) {
                    optionStyle = 'bg-clay border-forest/70 text-forest font-bold';
                  } else if (isUserSelection && !isCorrectAnswer) {
                    optionStyle = 'bg-rose-50 border-rose-200 text-rose-950';
                  } else {
                    optionStyle = 'opacity-50 border-moss bg-white text-earth/50';
                  }
                } else if (selectedOption === index) {
                  optionStyle = 'border-forest bg-clay/60 text-earth font-bold scale-[1.002]';
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleOptionSelect(index)}
                    disabled={isSubmitted || isQuestionAnswered}
                    className={`w-full p-4 text-left text-[13px] sm:text-xs rounded-2xl border transition duration-150 flex items-center justify-between cursor-pointer ${optionStyle}`}
                  >
                    <span>{option}</span>
                    <span className="font-mono text-[10px] font-bold px-2.5 py-1 bg-clay text-earth/70 border border-moss rounded-lg">
                      {String.fromCharCode(65 + index)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Answer feedbacks */}
            {feedback && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-4 rounded-2xl border ${
                  feedback.isCorrect
                    ? 'border-forest/30 bg-clay/40 text-earth'
                    : 'border-rose-100 bg-rose-50/10 text-rose-950'
                }`}
              >
                <div className="flex items-center gap-2.5 font-bold text-xs mb-1.5">
                  {feedback.isCorrect ? (
                    <>
                      <Check className="w-5 h-5 text-forest bg-white rounded-full p-0.5 border border-moss" />
                      <span>Parabéns! Explicando a resposta:</span>
                    </>
                  ) : (
                    <>
                      <X className="w-5 h-5 text-rose-600 bg-white rounded-full p-0.5 border border-rose-200" />
                      <span>Ops, resposta errada! Vamos aprender mais:</span>
                    </>
                  )}
                </div>
                <p className="text-xs text-earth/80 whitespace-pre-line leading-relaxed">
                  {feedback.explanation}
                </p>

                {feedback.isCorrect && currentQuestion.badgeToUnlock && (
                  <div className="mt-3.5 inline-flex items-center gap-2 bg-white text-wood text-xs px-3 py-1.5 rounded-xl border border-moss font-bold shadow-3xs uppercase tracking-wide">
                    <Award className="w-4 h-4 text-tan fill-tan" />
                    <span>Selo Desbloqueado: {badges.find(b => b.id === currentQuestion.badgeToUnlock)?.name}!</span>
                  </div>
                )}
              </motion.div>
            )}

            {/* Bottom Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-clay pt-4 sm:pt-5 mt-2 gap-3">
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentQuestionIndex === 0}
                  className="flex-1 sm:flex-initial px-4 py-2 bg-clay text-earth/70 border border-moss hover:bg-clay/80 hover:text-earth disabled:opacity-45 disabled:cursor-not-allowed rounded-xl text-xs font-semibold cursor-pointer duration-150"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={currentQuestionIndex === totalQuestions - 1}
                  className="flex-1 sm:flex-initial px-4 py-2 bg-clay text-earth/70 border border-moss hover:bg-clay/80 hover:text-earth disabled:opacity-45 disabled:cursor-not-allowed rounded-xl text-xs font-semibold cursor-pointer duration-150"
                >
                  Próxima
                </button>
              </div>

              {!isQuestionAnswered && !isSubmitted ? (
                <button
                  onClick={handleAnswerSubmit}
                  disabled={selectedOption === null}
                  className="w-full sm:w-auto px-5 py-2.5 bg-forest hover:bg-forest/90 disabled:bg-clay disabled:text-earth/30 text-white rounded-xl text-xs font-bold transition duration-150 cursor-pointer shadow-xs"
                >
                  Confirmar Resposta (+{currentQuestion.xpReward} XP)
                </button>
              ) : (
                <div className="w-full sm:w-auto text-center text-xs text-forest font-bold bg-clay/50 border border-moss px-3 py-2 rounded-xl">
                  {feedback?.isCorrect || isQuestionAnswered ? 'Você garantiu seus pontos nesta questão! ⭐' : 'Questão respondida!'}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Badges Drawer Showcases */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-moss p-4 sm:p-6 space-y-4">
        <div>
          <h3 className="font-serif font-bold text-earth text-sm sm:text-base flex items-center gap-1.5">
            <Award className="w-4 h-4 sm:w-5 sm:h-5 text-wood" />
            Galeria de Selos de Engajamento
          </h3>
          <p className="text-xs text-earth/70">Desbloqueio progressivo de medalhas virtuais conforme seu índice de acertos no Quiz.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-2">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-3.5 rounded-2xl border flex flex-col items-center text-center gap-2.5 transition duration-150 ${
                badge.unlocked
                  ? 'bg-clay/10 border-tan shadow-xs'
                  : 'bg-clay/5 border-moss/65 opacity-45 select-none'
              }`}
            >
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-base sm:text-lg select-none shadow-3xs border ${
                badge.unlocked ? badge.color : 'bg-clay text-earth/30 border-moss'
              }`}>
                {badge.icon}
              </div>
              
              <div className="space-y-1">
                <h4 className="text-[11px] sm:text-xs font-bold text-earth leading-tight">
                  {badge.name}
                </h4>
                <p className="text-[9px] sm:text-[10px] text-earth/70 leading-normal font-sans">
                  {badge.unlocked ? badge.description : `Requisito: ${badge.requirement}`}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onResetQuiz}
          className="inline-flex items-center gap-2 text-xs text-forest bg-clay hover:bg-clay/80 border border-moss px-4 py-2.5 rounded-xl font-bold transition duration-150 cursor-pointer shadow-3xs"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reiniciar Questionário para Estudar de Novo</span>
        </button>
      </div>
    </div>
  );
};
