import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to get or initialize GoogleGenAI safely and dynamically
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY_API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  try {
    return new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  } catch (error) {
    console.error("Failed to initialize Gemini AI client dynamically:", error);
    return null;
  }
}

// REST API for conversational eco-suggestions
app.post('/api/chat', async (req, res) => {
  const { messages, userProfile } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Mensagens inválidas ou não fornecidas' });
  }

  // Focus system instructions in PT-BR, aligning with sustainability & technology
  const systemInstruction = `Você é o EcoBot, um assistente inteligente, amigável e especialista em sustentabilidade e tecnologias verdes.
Seu objetivo é inspirar e dar sugestões de ações diárias ecológicas, explicar conceitos de inovações tecnológicas de preservação ambiental e engajar o usuário no gamification dele.

Seu perfil de conversa:
1. Sempre responda em Português do Brasil de forma empática, clara e construtiva. Se o usuário falar de conquistas, dê parabéns!
2. Apresente dados interessantes sobre CO2 economizado, energia poupada ou árvores virtuais plantadas, quando fizer sentido.
3. Se a pergunta for sobre inovação recente de tecnologia e ecologia, cite descobertas reais como baterias de areia biodegradáveis, bioplásticos de algas ou recifes de coral em 3D.
4. Estimule o usuário a responder nosso Quiz e cumprir as tarefas diárias na aba de gamificação para ganhar pontos, badges e subir no ranking.
5. Se for perguntado sobre uma idea prática de mudança de hábito, dê opções curtas, separadas por tópicos bonitos e fáceis de aplicar no dia a dia.

Status atual do usuário:
- Nível: ${userProfile?.level || 1}
- Selos: ${userProfile?.badges && userProfile.badges.length > 0 ? userProfile.badges.join(', ') : 'Iniciante Ecológico'}
- Pontos de Experiência (XP): ${userProfile?.xp || 0} XP
- Impacto Estimado: ${userProfile?.totalImpact?.co2 || 0}g de CO2 evitados.`;

  try {
    const client = getGeminiClient();

    if (!client) {
      // Clean fallback response with actual useful static recommendations so the user still has an amazing experience
      const userMessage = messages[messages.length - 1]?.content?.toLowerCase() || '';
      let text = '';
      let sources: { title: string; url: string }[] = [];

      if (userMessage.includes('oi') || userMessage.includes('ola') || userMessage.includes('olá') || userMessage.includes('bom dia') || userMessage.includes('boa tarde') || userMessage.includes('boa noite') || userMessage.includes('tudo bem')) {
        text = `Olá! 😊 Que ótimo falar com você! Eu sou o EcoBot, seu parceiro ecológico para um dia a dia mais sustentável com o auxílio da tecnologia.

Como posso ajudar você hoje em nosso ambiente de testes? Podemos conversar sobre:
💡 **Dicas Práticas de Sustentabilidade** para aplicar na sua rotina;
🔋 **Inovações Tecnológicas Verdes** como Baterias de Areia ou Plásticos de Algas;
📊 Seu progresso nas **Tarefas e Quizzes** para subir no nosso Leaderboard!`;
      } else if (userMessage.includes('dica') || userMessage.includes('sugest') || userMessage.includes('ideia') || userMessage.includes('hábito') || userMessage.includes('habito') || userMessage.includes('ajuda')) {
        text = `Aqui estão 3 ideias super práticas e eficientes para reduzir seu impacto ambiental e economizar hoje mesmo:

1️⃣ **Modo Eco no Setup (Eletricidade)**: Ajuste o brilho do monitor para 70% ou 80%. Isso consome até 20% menos energia da tela e prolonga a vida útil da bateria dos aparelhos.
2️⃣ **Limpeza Digital (Servidores)**: Delete e-mails promocionais antigos. Cada e-mail armazenado gera em média 4g de emissões secundárias de CO2 na nuvem por causa do gásto térmico contínuo de servidores!
3️⃣ **Suspensão Automática**: Ative o desligamento automático do monitor do computador após 15 minutos sem uso.

Qual dessas você vai começar a pôr em prática agora?`;
        sources = [
          { title: "Limpeza de E-mails e CO2 - BBC", url: "https://www.bbc.com/portuguese/vert-earth-51820521" },
          { title: "Consumo de E-mails em Data Centers - EnerGuide", url: "https://www.energuide.be" }
        ];
      } else if (userMessage.includes('areia') || userMessage.includes('battery') || userMessage.includes('bateria') || userMessage.includes('finlândia') || userMessage.includes('finlandia')) {
        text = `As **Baterias de Areia (Sand Batteries)** desenvolvidas na Finlândia são uma das maiores inovações tecnológicas de ecologia recente! 🔋

Elas consistem em silos gigantes preenchidos com areia de baixa qualidade, que são aquecidos a mais de 500°C usando eletricidade excedente limpa (solar e eólica). A areia consegue acumular essa energia térmica por meses com perda quase nula, ajudando a aquecer distritos residenciais inteiros durante invernos severos sem emitir um único grama de gás de efeito estufa.

É a tecnologia unindo simplicidade e inteligência para salvar nosso ecossistema!`;
        sources = [
          { title: "Polar Night Energy - Sand Batteries", url: "https://polarnightenergy.fi" },
          { title: "Finlândia lança primeira bateria de areia - BBC", url: "https://www.bbc.com/news/science-environment-61996520" }
        ];
      } else if (userMessage.includes('inovação') || userMessage.includes('inovaçao') || userMessage.includes('tecnologia') || userMessage.includes('moderno') || userMessage.includes('pense') || userMessage.includes('futuro')) {
        text = `O futuro das **Tecnologias Ecológicas** está a todo vapor! Olha só essas 3 inovações fantásticas do mundo real:

🌱 **Bioplásticos de Algas**: Plásticos bio-orgânicos que se desintegram por completo na água salgada em menos de um mês, eliminando o problema alarmante de microplásticos.
🪸 **Recifes Artificiais 3D**: Impressão em 3D de blocos de carbonato de cálcio idênticos a recifes de coral nativos, ideais para regenerar ecossistemas oceânicos dizimados.
🧠 **Smart Grids com IA**: Algoritmos inteligentes que gerenciam a flutuação de energia solar e eólica em tempo real nas cidades para minar perdas na rede.`;
        sources = [
          { title: "Inovações com Algas Marinhas - Nature", url: "https://www.nature.com" },
          { title: "Recifes em 3D para restauração marinha - Reefy", url: "https://reefy.nl" }
        ];
      } else if (userMessage.includes('ia') || userMessage.includes('inteligencia') || userMessage.includes('inteligência') || userMessage.includes('floresta') || userMessage.includes('desmatamento')) {
        text = `A inteligência artificial é uma forte aliada contra o desmatamento! 🌳

Utilizando microfones instalados em árvores da floresta e acoplados a painéis solares pequenos (como o projeto Rainforest Connection), algoritmos de IA filtram o som em tempo real para detectar qualquer sinal de motosserras, tiros ou caminhões a quilômetros de distância. No mesmo segundo, alertas com a geolocalização exata são transmitidos a satélites para que frentes de proteção ajam de imediato!`;
        sources = [
          { title: "Rainforest Connection - Acoustic AI", url: "https://rfcx.org" }
        ];
      } else if (userMessage.includes('co2') || userMessage.includes('carbono') || userMessage.includes('clima') || userMessage.includes('emissão') || userMessage.includes('emissao') || userMessage.includes('pegada')) {
        text = `Sua pegada ambiental em nosso sistema já marca **${userProfile?.totalImpact?.co2 || 120}g de CO2 evitados** no painel ecológico! Um começo impecável! 🌍

O dióxido de carbono (CO2) é o maior propulsor do efeito estufa vindo de atividades humanas. No mundo digital, o envio de um e-mail com anexo ou fazer transmissões contínuas de vídeo em 4K usam energia massiva de servidores distantes. Reduzir vídeos para HD (720p) ou esvaziar a lixeira digital ajudam diretamente no combate contínuo a essas emissões invisíveis!`;
        sources = [
          { title: "Histórico Global de Emissões - Our World in Data", url: "https://ourworldindata.org/co2-emissions" }
        ];
      } else if (userMessage.includes('energia') || userMessage.includes('luz') || userMessage.includes('eletricidade') || userMessage.includes('aparelho') || userMessage.includes('computador') || userMessage.includes('setup')) {
        text = `Você sabia que o **"Consumo Vampiro"** (aparelhos eletrônicos em modo Standby) é responsável por cerca de 10% a 15% do custo da sua fatura de eletricidade? 🔌

Para mitigar isso no seu computador e quarto ecológico, o melhor hábito prático é usar réguas ou filtros de linha com interruptor de segurança para cortar totalmente a corrente do monitor, carregadores, caixas de som e periféricos antes de dormir ou de sair de casa!`;
        sources = [
          { title: "Equipamentos em Standby e Consumo Eficiente - Procel", url: "http://www.procelinfo.com.br" }
        ];
      } else if (userMessage.includes('agua') || userMessage.includes('água') || userMessage.includes('banho') || userMessage.includes('torneira')) {
        text = `Economizar água limpa é garantir a resiliência hídrica do planeta! 🌊

Um banho clássico residencial de 15 minutos drena em média 135 litros de água encanada. Se você encurtar para 6 a 8 minutos e desligar temporariamente a torneira enquanto se ensaboa, você poupa até 90 litros por banho, fora a eletricidade economizada pelo chuveiro elétrico ou gás!`;
        sources = [
          { title: "Guia de Consumo Consciente de Água - ANA", url: "https://www.gov.br/ana" }
        ];
      } else if (userMessage.includes('quiz') || userMessage.includes('pergunta') || userMessage.includes('pontos') || userMessage.includes('nivel') || userMessage.includes('liderança') || userMessage.includes('ranking') || userMessage.includes('tarefa') || userMessage.includes('selos')) {
        text = `Você está brilhando por aqui! Seu perfil está no **Nível ${userProfile?.level || 1}** com **${userProfile?.xp || 0} XP**! 🏆

Para conquistar novos selos ecológicos e decolar no ranking:
1️⃣ Acesse nossa aba **"Quiz Ecológico"** para responder à pergunta diária e fixar novos termos de ecotech.
2️⃣ Visite **"Ações Diárias"**, ative os compromissos sustentáveis cumpridos e registre o seu impacto positivo em tempo real!`;
      } else {
        text = `Que questão interessante! 🌿 A união entre sustentabilidade diária e inovações inteligentes é a melhor receita para preservar nosso amanhã.

---
💡 **Nota Ecológica**: O EcoBot está operando offline integrado. Se você configurar a sua **\`GEMINI_API_KEY\`** usando a barra de ferramentas do painel de **Secrets (Segredos)** do AI Studio (ícone de engrenagem no topo direito do preview), eu poderei responder a essa sua pergunta em tempo real pesquisando ao vivo no Google com minha IA completa!

Enquanto isso, você pode testar conversar comigo sobre estes temas locais integrados:
✏️ 'Dicas ecológicas';
✏️ 'Bateria de areia';
✏️ 'Inteligência Artificial';
✏️ 'Como economizar energia ou água';
✏️ 'Sobre minhas tarefas e quiz'.`;
      }

      return res.json({ text, sources });
    }

    // Format history for model using @google/genai standard properties.
    // Convert array to the standard format for generateContent: role and parts: [{ text }]
    const contents = messages.map((m: any) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        tools: [{ googleSearch: {} }],
      },
    });

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const sources = chunks
      ?.map((chunk: any) => {
        if (chunk.web) {
          return {
            title: chunk.web.title,
            url: chunk.web.uri,
          };
        }
        return null;
      })
      .filter((item: any) => item !== null) || [];

    res.json({ text: response.text, sources });
  } catch (error: any) {
    console.error('Gemini API Error during generation:', error);
    res.status(500).json({
      error: 'Infelizmente ocorreu um erro ao gerar a resposta no Gemini.',
      details: error.message || error,
    });
  }
});

// Endpoint to check if the Gemini API key is configured
app.get('/api/config', (req, res) => {
  const hasKey = !!(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.GOOGLE_GENAI_API_KEY);
  res.json({ apiKeyIsSet: hasKey });
});

// Path resolution
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  const distPath = path.join(process.cwd(), 'dist');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`EcoServer running on http://0.0.0.0:${PORT}`);
});
