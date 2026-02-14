import React, { useState, useEffect } from 'react';
import type { Choice, QuizItem } from './types';
import { flowerChoices, chocolateChoices } from './data';
import { quizData } from './quizData';

const App: React.FC = () => {
  const [step, setStep] = useState<'start' | 'flower-anim' | 'flowers' | 'loveLetter' | 'chocolates' | 'quiz' | 'final'>('start');
  const [selections, setSelections] = useState<{ flower: Choice | null; chocolate: Choice | null }>({ flower: null, chocolate: null });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizStep, setQuizStep] = useState<'question' | 'reveal' | 'typing'>('question');
  const [typingInfo, setTypingInfo] = useState<{ category: 'movie' | 'city'; question: string } | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [revealMessage, setRevealMessage] = useState<string | null>(null);
  const [loveLetterParts, setLoveLetterParts] = useState<string[]>([]);
  const [testAnswer, setTestAnswer] = useState<null | 'yes' | 'no'>(null);
  const [buttonClickAttempts, setButtonClickAttempts] = useState(0);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, left: 0 });

  const handleSelectFlower = (flower: Choice) => {
    setSelections({ ...selections, flower });
    setStep('flower-anim');
  };

  useEffect(() => {
    if (step === 'flower-anim') {
      const timer = setTimeout(() => setStep('loveLetter'), 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleSelectChocolate = (chocolate: Choice) => setSelections({ ...selections, chocolate });

  const advanceQuestion = () => {
    setQuizStep('question');
    setRevealMessage(null);
    setButtonClickAttempts(0);
    setTypingInfo(null);
    setInputValue('');
    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setStep('final');
    }
  };

  const handleRestart = () => {
    setSelections({ flower: null, chocolate: null });
    setCurrentQuestionIndex(0);
    setTestAnswer(null);
    setQuizStep('question');
    setRevealMessage(null);
    setLoveLetterParts([]);
    setButtonClickAttempts(0);
    setStep('start');
  };

  const FlowerSelectionGrid: React.FC<{ onSelect: (choice: Choice) => void }> = ({ onSelect }) => (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-center animate-fade-in">
      <h2 className="font-pacifico text-4xl text-rose-600 mb-8">Okhtari lwerda dyalk a Souad</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {flowerChoices.map((choice) => (
          <button key={choice.id} onClick={() => onSelect(choice)} className="p-4 rounded-xl transition-all duration-300 transform hover:scale-125 focus:outline-none focus:ring-4 focus:ring-rose-300 bg-rose-50 text-rose-500">
            <choice.icon className="h-24 w-24 mx-auto mb-2" />
            <span className="font-bold text-lg text-gray-700">{choice.name}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const FlowerAnimation: React.FC<{ flower: Choice }> = ({ flower }) => (
    <div className="fixed inset-0 flex items-center justify-center bg-rose-100/50 backdrop-blur-sm z-50">
      <flower.icon className="h-64 w-64 text-rose-500 animate-grow" />
    </div>
  );

  const LoveLetterView: React.FC<{ flower: Choice; onNext: () => void }> = ({ flower, onNext }) => (
    <div className="w-full max-w-2xl mx-auto bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 sm:p-8 text-center animate-fade-in">
      <h2 className="font-pacifico text-4xl text-rose-600 mb-6">Brra men 3nd Yanis l Souad</h2>
      <p className="text-lg text-gray-800 text-left whitespace-pre-line leading-relaxed mb-8">{flower.loveLetter}</p>
      <button onClick={onNext} className="bg-rose-500 text-white font-bold py-3 px-8 rounded-full text-xl transform hover:scale-110 transition-transform duration-300 shadow-lg">Tali l chklat</button>
    </div>
  );

  const ChocolateChoiceComponent: React.FC<{ onSelect: (choice: Choice) => void; selected: Choice | null; onNext: () => void; }> = ({ onSelect, selected, onNext }) => (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-center animate-fade-in">
      <h2 className="font-pacifico text-4xl text-rose-600 mb-8">Daba, khodi chklat li bghiti a Souad</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {chocolateChoices.map((choice) => {
          const isSelected = selected?.id === choice.id;
          return (
            <button key={choice.id} onClick={() => onSelect(choice)} disabled={!!selected && !isSelected} className={`p-4 rounded-xl transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-rose-300 ${isSelected ? 'bg-rose-500 text-white ring-4 ring-rose-400 scale-110' : 'bg-rose-100 text-rose-700'} ${!!selected && !isSelected ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <choice.icon className="h-16 w-16 mx-auto mb-2" />
              <span className="font-bold text-lg">{choice.name}</span>
            </button>
          );
        })}
      </div>
      {selected && (
        <div className="bg-rose-50 p-6 rounded-lg text-center animate-fade-in">
          <p className="text-xl text-gray-800 font-semibold mb-6">{selected.loveLetter}</p>
          <button onClick={onNext} className="bg-rose-500 text-white font-bold py-3 px-8 rounded-full text-xl transform hover:scale-110 transition-transform duration-300 shadow-lg">Bda l Quiz</button>
        </div>
      )}
    </div>
  );

  const QuizComponent: React.FC = () => {
    const question = quizData[currentQuestionIndex];

    if (quizStep === 'reveal') {
      return (
        <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-center animate-fade-in">
          <div className="animate-pop-in">
            <p className="text-2xl text-rose-800 font-semibold mb-8">{revealMessage}</p>
            <button onClick={advanceQuestion} className="bg-rose-500 text-white font-bold py-3 px-8 rounded-full text-xl transform hover:scale-110 transition-transform duration-300 shadow-lg">Tali</button>
          </div>
        </div>
      );
    }
    
    if (quizStep === 'typing') {
      const handleSubmit = () => {
        if (typingInfo?.category === 'movie') {
          setRevealMessage('wach fih lhwa');
        } else if (typingInfo?.category === 'city') {
          setRevealMessage('milyonir ab9');
        }
        setQuizStep('reveal');
      };
      return (
        <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-center animate-fade-in">
            <h2 className="font-pacifico text-3xl text-rose-600 mb-8">{typingInfo?.question}</h2>
            <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} className="w-full p-3 border-2 border-rose-200 rounded-lg mb-6 text-lg" placeholder="ktbi hna..."/>
            <button onClick={handleSubmit} className="bg-rose-500 text-white font-bold py-3 px-8 rounded-full text-xl transform hover:scale-110 transition-transform duration-300 shadow-lg">Safi</button>
        </div>
      );
    }

    const handlePrankButtonHover = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (buttonClickAttempts >= 2) return;
        const button = e.currentTarget;
        const container = button.parentElement as HTMLElement;
        const containerRect = container.getBoundingClientRect();
        const newTop = Math.random() * (containerRect.height - button.offsetHeight);
        const newLeft = Math.random() * (containerRect.width - button.offsetWidth);
        setButtonPosition({ top: newTop, left: newLeft });
        setButtonClickAttempts(prev => prev + 1);
    };

    return (
      <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-center animate-fade-in">
        <h2 className="font-pacifico text-3xl text-rose-600 mb-8">{question.question}</h2>
        {question.type === 'normal' && (
          <div className="grid grid-cols-2 gap-4">
            {question.options.map((option, index) => <button key={index} onClick={advanceQuestion} className="bg-rose-100 text-rose-700 font-bold p-4 rounded-xl transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-rose-300">{option}</button>)}
          </div>
        )}
        {question.type === 'interactive' && (
          <div className={`relative ${question.prankType === 'moving-buttons' ? 'h-64' : ''} grid grid-cols-2 md:grid-cols-4 gap-4`}>
            {question.options.map((choice) => {
              const isLoveLetterPart = currentQuestionIndex >= 15;
              const prankProps = question.prankType === 'moving-buttons' ? {
                onMouseEnter: handlePrankButtonHover,
                style: buttonClickAttempts < 2 ? { position: 'absolute' as 'absolute', top: `${buttonPosition.top}px`, left: `${buttonPosition.left}px`, transition: 'top 0.3s, left 0.3s' } : {},
              } : {};
              
              return (
                <button key={choice.id} onClick={() => { 
                    if (choice.isSomethingElse) {
                        setTypingInfo({ category: choice.category!, question: question.question });
                        setQuizStep('typing');
                    } else if (isLoveLetterPart) {
                        setLoveLetterParts(prev => [...prev, choice.reveal]);
                        advanceQuestion();
                    } else {
                        setRevealMessage(choice.reveal); 
                        setQuizStep('reveal');
                    }
                }} 
                className="p-4 rounded-xl transition-all duration-300 transform hover:scale-125 focus:outline-none focus:ring-4 focus:ring-rose-300 bg-rose-50 text-rose-500"
                {...prankProps}
                >
                  <choice.icon className="h-24 w-24 mx-auto mb-2" />
                  <span className="font-bold text-lg text-gray-700">{choice.name}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderStep = () => {
    switch (step) {
      case 'start':
        return (
          <div className="text-center p-8 animate-fade-in">
            <h1 className="font-pacifico text-5xl text-rose-600 mb-4">Mofaja2a l 7oubi Souad</h1>
            <p className="text-xl text-gray-700 mb-8">Marhaba a 7yati! Wakha l masafa binatna, bghit ndir lik had l mofaja2a.</p>
            <button onClick={() => setStep('flowers')} className="bg-rose-500 text-white font-bold py-4 px-8 rounded-full text-2xl transform hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-2xl">Bday!</button>
          </div>
        );
      case 'flowers': return <FlowerSelectionGrid onSelect={handleSelectFlower} />;
      case 'flower-anim': return <FlowerAnimation flower={selections.flower!} />;
      case 'loveLetter': return <LoveLetterView flower={selections.flower!} onNext={() => setStep('chocolates')} />;
      case 'chocolates': return <ChocolateChoiceComponent onSelect={handleSelectChocolate} selected={selections.chocolate} onNext={() => setStep('quiz')} />;
      case 'quiz': return <QuizComponent />;
      case 'final':
        return (
          <div className="w-full max-w-3xl mx-auto bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 sm:p-8 text-center animate-fade-in">
            <h2 className="font-pacifico text-4xl text-rose-600 mb-6">Risala Khassa l Souad Dyali</h2>
            <div className="text-left text-lg text-gray-800 bg-rose-50 p-6 rounded-lg whitespace-pre-line leading-relaxed mb-8 max-h-96 overflow-y-auto">
              {loveLetterParts.join(' ')}
            </div>
            <div className="mt-8 pt-6 border-t border-rose-200">
              {!testAnswer ? (
                <div className="animate-fade-in">
                  <p className="text-xl text-gray-700 mb-4">Wa swal sgher... wach khditi mzyan f test?</p>
                  <div className="flex justify-center gap-4">
                    <button onClick={() => setTestAnswer('yes')} className="bg-green-500 text-white font-bold py-2 px-6 rounded-full text-lg transform hover:scale-110 transition-transform duration-300 shadow-md">Ah!</button>
                    <button onClick={() => setTestAnswer('no')} className="bg-red-500 text-white font-bold py-2 px-6 rounded-full text-lg transform hover:scale-110 transition-transform duration-300 shadow-md">La</button>
                  </div>
                </div>
              ) : (
                <div className="animate-fade-in">
                  {testAnswer === 'yes' ? <p className="text-xl text-gray-700">bravo aji nlhs lik rjlik</p> : <p className="text-xl text-gray-700">Mach mochkil, ana dima fakhor bik a hbiba dyali!</p>}
                  <p className="text-5xl my-4">🦶👅</p>
                </div>
              )}
            </div>
            {testAnswer && <button onClick={handleRestart} className="mt-8 bg-rose-500 text-white font-bold py-3 px-6 rounded-full text-lg transform hover:scale-110 transition-transform duration-300 shadow-md">N3awdo?</button>}
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-rose-100 to-red-100">
      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes grow { 0% { transform: scale(0.5); opacity: 0; } 50% { transform: scale(1.2); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
        @keyframes pop-in { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
        .animate-grow { animation: grow 2s cubic-bezier(0.25, 1, 0.5, 1) forwards; }
        .animate-fade-in { animation: fade-in 0.7s ease-out forwards; }
        .animate-pop-in { animation: pop-in 0.5s ease-out forwards; }
      `}</style>
      {renderStep()}
    </div>
  );
};

export default App;
