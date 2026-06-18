import React from 'react';
import { motion } from 'motion/react';
import { Newspaper, ArrowUpRight, MessageSquare, Info } from 'lucide-react';
import { EcoInnovation } from '../types';

interface EcoInnovationsProps {
  innovations: EcoInnovation[];
  onDiscussInnovation: (discussPrompt: string) => void;
}

export const EcoInnovations: React.FC<EcoInnovationsProps> = ({
  innovations,
  onDiscussInnovation
}) => {
  return (
    <div className="space-y-6" id="eco-innovations-container">
      {/* Introduction banner */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-moss p-4 sm:p-6 space-y-3 shadow-xs">
        <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-wider">
          <Newspaper className="w-4 h-4 text-forest" />
          <span>Inovação, Tecnologia & Ecologia</span>
        </div>
        <h2 className="text-lg sm:text-xl font-serif font-bold text-earth">Biblioteca de Inovações Ecológicas</h2>
        <p className="text-xs text-earth/70 leading-relaxed">
          Explore as tecnologias ambientais mais maduras, eficazes e inovadoras de preservação ambiental no planeta. Se quiser se aprofundar, clique no atalho para enviar a dúvida diretamente ao EcoBot e iniciar uma discussão inteligente.
        </p>
      </div>

      {/* Grid of innovations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {innovations.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-2xl sm:rounded-3xl border border-moss p-4 sm:p-6 shadow-xs hover:border-sage duration-200 transition flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              {/* Category tag */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-wood bg-clay px-2.5 py-1 rounded-md border border-moss">
                  {item.category}
                </span>
                <span className="text-[10px] text-earth/60 flex items-center gap-1 font-mono font-bold">
                  EFICÁCIA: <strong className="text-forest">{item.efficacy}</strong>
                </span>
              </div>

              {/* Title */}
              <div className="space-y-1">
                <h3 className="text-base font-serif font-bold text-earth tracking-tight flex items-center gap-1.5">
                  {item.title}
                </h3>
                <h4 className="text-xs font-semibold text-wood">{item.subtitle}</h4>
              </div>

              {/* Description */}
              <p className="text-xs text-earth/80 leading-relaxed font-sans">
                {item.description}
              </p>

              {/* Detailed scientific bullet points */}
              <div className="bg-clay/40 rounded-xl p-3.5 space-y-2 border border-moss">
                <span className="text-[10px] font-bold text-earth/50 block uppercase tracking-wider flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-sage" />
                  Mecanismos Científicos da Inovação:
                </span>
                <ul className="space-y-1.5 text-xs text-earth/85 pl-1 list-none">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                      <span className="text-forest mt-1 font-bold text-md leading-none">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom action button */}
            <div className="pt-3 border-t border-clay flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] text-earth/50 italic font-mono font-bold">TEMAS DE DISCUSSÃO:</span>
              
              <button
                type="button"
                onClick={() => onDiscussInnovation(item.discussPrompt)}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-forest bg-clay hover:bg-clay/70 border border-moss px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl transition duration-150 cursor-pointer w-full sm:w-auto"
              >
                <MessageSquare className="w-3.5 h-3.5 text-forest" />
                <span>Conversar no Chat</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
