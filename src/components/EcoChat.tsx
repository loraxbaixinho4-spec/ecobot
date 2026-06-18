import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Leaf, Sparkles, AlertCircle, RefreshCw, Smartphone, Zap, ExternalLink } from 'lucide-react';
import { Message, UserProfile } from '../types';

interface EcoChatProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isPending: boolean;
  userProfile: UserProfile;
}

const PRESETS = [
  "💡 Me dê 3 dicas práticas de sustentabilidade para economizar luz hoje.",
  "🔋 Explique a tecnologia das Baterias de Areia (Sand Batteries).",
  "🌱 Como a inteligência artificial ajuda a prever o desmatamento?",
  "🥤 Qual o impacto ecológico real de trocar plástico por fibra de coco?"
];

export const EcoChat: React.FC<EcoChatProps> = ({
  messages,
  onSendMessage,
  isPending,
  userProfile
}) => {
  const [input, setInput] = useState('');
  const [apiKeyIsSet, setApiKeyIsSet] = useState<boolean>(true);
  const [showConfigInfo, setShowConfigInfo] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isPending]);

  useEffect(() => {
    // Dynamic api key validation
    fetch('/api/config')
      .then(res => res.json())
      .then(data => {
        if (data && typeof data.apiKeyIsSet === 'boolean') {
          setApiKeyIsSet(data.apiKeyIsSet);
        }
      })
      .catch(err => {
        console.error("Failed to fetch API config status:", err);
      });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    if (isPending) return;
    onSendMessage(suggestion);
  };

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 sm:min-h-[550px] bg-white rounded-2xl sm:rounded-3xl border border-moss shadow-sm overflow-hidden relative" id="ecobot-chat-container">
      {/* Bot Header - Natural styling */}
      <div className="bg-gradient-to-r from-clay via-clay/60 to-white px-4 py-3 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between border-b border-moss gap-2">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-forest flex items-center justify-center text-white font-semibold shadow-inner">
              <Leaf className="w-5 h-5 text-clay animate-pulse" />
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-sage border-2 border-white rounded-full animate-pulse-slow"></span>
          </div>
          <div>
            <h3 className="font-serif font-bold text-earth text-sm sm:text-base flex items-center gap-1.5">
              EcoBot Inteligente
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider border ${
                apiKeyIsSet 
                  ? 'bg-forest/10 text-forest border-forest/20' 
                  : 'bg-amber-100 text-amber-800 border-amber-300'
              }`}>
                {apiKeyIsSet ? 'AI ACTIVE' : 'LOCAL ECO MODE'}
              </span>
            </h3>
            <p className="text-[11px] sm:text-xs text-sage font-semibold">Tecnologia e Ecologia em Harmonia</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] bg-clay/70 text-earth/80 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl border border-moss shadow-xs self-start sm:self-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-forest animate-ping"></span>
          <span>Sincronizado • Nível {userProfile.level}</span>
        </div>
      </div>

      {/* Offline Eco Mode Warning Banner */}
      {!apiKeyIsSet && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50/50 border-b border-amber-200/60 px-4 py-2.5 flex items-center justify-between text-[11px] text-amber-900 font-sans shadow-3xs">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Modo Offline Inteligente:</strong> Chaleira de IA local funcional. <button onClick={() => setShowConfigInfo(true)} className="underline hover:text-amber-950 font-bold">Ative o Gemini em tempo real</button> com buscas reais!
            </span>
          </div>
          <button 
            type="button"
            onClick={() => setShowConfigInfo(true)}
            className="text-[10px] bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold px-2 py-1 rounded-md transition duration-150 cursor-pointer"
          >
            Configurar
          </button>
        </div>
      )}

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-clay/10">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center max-w-md mx-auto space-y-6">
            <div className="p-4 bg-clay rounded-3xl border border-moss text-forest">
              <Sparkles className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h4 className="text-earth font-serif font-bold text-lg">Olá! Eu sou o EcoBot! 🌿</h4>
              <p className="text-xs text-earth/80 leading-relaxed">
                Estou pronto para conversar sobre sustentabilidade, hábitos conscientes e as inovações tecnológicas mais recentes do mundo verde.
              </p>
              <p className="text-[11px] text-sage font-medium">
                Dica técnica: Pergunte sobre as inovações exibidas na biblioteca ou clona e manda direto pra mim!
              </p>
            </div>

            <div className="w-full space-y-2 pt-2">
              <p className="text-[10px] font-bold text-earth/50 text-left uppercase tracking-wider pl-1 font-sans">
                Sugestões de Perguntas Rápidas:
              </p>
              <div className="grid grid-cols-1 gap-2 text-left">
                {PRESETS.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(p)}
                    className="p-3 text-xs text-earth/85 bg-white border border-moss hover:border-sage hover:bg-clay/30 rounded-xl transition text-left cursor-pointer duration-150 shadow-3xs"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] sm:max-w-[85%] rounded-2xl p-3.5 sm:p-4 text-[13px] sm:text-xs leading-relaxed shadow-3xs ${
                      m.role === 'user'
                        ? 'bg-forest text-white font-medium rounded-tr-none'
                        : 'bg-[#F2F4F0] text-[#2E3B23] border border-moss rounded-tl-none font-sans'
                    }`}
                  >
                    {/* Role signature */}
                    <div className={`text-[9px] font-mono mb-1.5 flex items-center gap-1 font-bold ${
                      m.role === 'user' ? 'text-clay/80' : 'text-sage'
                    }`}>
                      {m.role === 'assistant' ? (
                        <>
                          <Leaf className="w-3 h-3 text-forest" />
                          <span>EcoBot • {m.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </>
                      ) : (
                        <span>Você • {m.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      )}
                    </div>
                    {/* Content text formatted nicely */}
                    <div className="whitespace-pre-line leading-relaxed font-sans text-[13px] sm:text-xs">
                      {m.content}
                    </div>

                    {m.role === 'assistant' && m.sources && m.sources.length > 0 && (
                      <div className="mt-4 pt-2.5 border-t border-moss/10">
                        <div className="text-[10px] font-bold text-sage mb-2 uppercase tracking-wider flex items-center gap-1">
                          <ExternalLink className="w-3 h-3 text-forest" />
                          <span>Fontes e Referências Reais:</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {m.sources.map((src, idx) => (
                            <a
                              key={idx}
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-clay/40 text-[10px] text-wood font-medium rounded-lg border border-moss/30 transition duration-150 shadow-3xs"
                            >
                              <span className="truncate max-w-[130px]">{src.title || 'Referência'}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isPending && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-clay/50 border border-moss text-earth/50 rounded-2xl px-4 py-3 text-xs rounded-tl-none flex items-center gap-2.5">
                  <span className="flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-forest animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-forest animate-bounce [animation-delay:0.4s]"></span>
                  </span>
                  <span className="text-[11px] font-bold text-forest font-mono">Analisando impacto ecológico...</span>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Form */}
      <div className="p-3 sm:p-4 bg-white border-t border-moss select-none">
        {messages.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-3 mb-1 whitespace-nowrap scrollbar-none -mx-1 px-1">
            {PRESETS.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSuggestionClick(p)}
                disabled={isPending}
                className="inline-block px-3.5 py-2 bg-clay/50 hover:bg-clay active:scale-95 hover:text-earth text-[11px] sm:text-xs text-earth/80 rounded-xl border border-moss select-none cursor-pointer duration-150 font-sans shadow-3xs"
              >
                {p}
              </button>
            ))}
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte sobre energia, reciclagem, inovações..."
            disabled={isPending}
            className="flex-1 px-4 py-3 bg-clay/25 hover:bg-clay/40 focus:bg-white text-sm text-earth placeholder-earth/40 rounded-xl border border-moss focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 duration-150 min-w-0"
          />
          <button
            type="submit"
            disabled={!input.trim() || isPending}
            className="px-4 py-3 bg-forest hover:bg-forest/90 border border-transparent disabled:bg-clay disabled:text-earth/30 text-white font-bold rounded-xl active:scale-95 transition duration-150 flex items-center justify-center shadow-xs cursor-pointer min-h-[44px]"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Help Modal Overlay */}
      <AnimatePresence>
        {showConfigInfo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-earth/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 pointer-events-auto"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white border border-moss rounded-2xl p-5 sm:p-6 max-w-sm sm:max-w-md w-full shadow-lg space-y-4 text-earth font-sans"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-amber-50 rounded-lg text-amber-700 border border-amber-200">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h4 className="font-serif font-bold text-base text-earth">Liberar IA Completa (Gemini)</h4>
                </div>
                <button 
                  onClick={() => setShowConfigInfo(false)}
                  className="px-2 py-0.5 text-sage hover:text-earth font-bold text-lg hover:bg-clay/35 rounded-lg transition"
                >
                  &times;
                </button>
              </div>

              <div className="space-y-3 text-xs text-earth/85 leading-relaxed font-sans">
                <p>
                  Atualmente, o <strong>EcoBot</strong> está rodando com um modelo de respostas locais ecológicas e simulações para que o seu app funcione perfeitamente de forma padrão!
                </p>
                <p>
                  Deseja ativar a inteligência artificial online do Gemini com capacidade de busca ao vivo no Google? Siga os passos abaixo:
                </p>
                <div className="bg-clay/30 border border-moss/65 p-3 rounded-xl space-y-2 font-medium">
                  <p className="flex gap-1.5">
                    <span className="text-forest font-bold">1.</span>
                    Procure o painel de **Secrets (Segredos)** ou Engrenagem de Configurações no canto superior do painel AI Studio Build.
                  </p>
                  <p className="flex gap-1.5">
                    <span className="text-forest font-bold">2.</span>
                    Adicione uma variável de chave com o nome exato: <code className="bg-clay px-1.5 py-0.5 rounded-md font-bold text-forest">GEMINI_API_KEY</code>
                  </p>
                  <p className="flex gap-1.5">
                    <span className="text-forest font-bold">3.</span>
                    Cole a sua chave de API gerada de forma gratuita.
                  </p>
                </div>
                <p className="text-[10px] text-sage font-semibold leading-normal">
                  Chaves de API configuradas no painel de Secrets são gerenciadas de forma 100% segura pelo servidor e ficam protegidas contra qualquer exposição no navegador.
                </p>
              </div>

              <button
                onClick={() => setShowConfigInfo(false)}
                className="w-full py-2.5 bg-forest hover:bg-forest/90 text-white font-bold text-xs rounded-xl transition duration-150 cursor-pointer"
              >
                Voltar ao Chat Ecológico
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
