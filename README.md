# Life36018 — Horizonte VR

Simulador 3D para adultos, com praia naturista, praça urbana, jardim e quatro personagens fictícios com conversas por IA. Interface em português, modo celular Shinecon e suporte WebXR.

## Executar

Requer Node.js 22. Na pasta do projeto:

```sh
npm start
```

Abra http://localhost:4180. Não há dependências para instalar. `npm run check` verifica a sintaxe e `npm run build` prepara os arquivos públicos para hospedagem.

## Personagens humanos

Clara (28), Rafael (32), Marina (30) e André (35) usam modelos humanos 3D texturizados, com rostos, cabelo, roupas e proporções humanas. Os quatro arquivos GLB somam aproximadamente 7 MB e são servidos junto do projeto. Não representam pessoas reais. Modelos gerados por Mint, disponibilizados pelo autor sob CC0 1.0; fontes em [assets/characters/LICENSE.md](assets/characters/LICENSE.md).

São modelos de estilo realista para tempo real, com limitações visíveis em aproximações do rosto. Não equivalem a humanos digitais cinematográficos. Os modelos são vestidos e estáticos, sem esqueleto, caminhada, expressões faciais ou sincronização labial; o simulador aplica somente um movimento sutil de postura e orientação. A praia mantém o contexto naturista adulto, mas esses avatares preservam as roupas originais.

Use os botões Clara, Rafael, Marina e André para se aproximar de cada personagem. O carregamento mostra progresso e permite tentar novamente em caso de falha. Os modelos carregados são reutilizados na troca de cenários.

## Controles

- Computador: WASD/setas para caminhar, arraste para olhar, E ou Conversar para iniciar uma conversa a menos de 3,2 m de alguém.
- Celular: arraste para olhar e use as setas na tela. Use o painel Encontre alguém para se aproximar dos personagens.
- Shinecon: entre na experiência, escolha Celular · Shinecon, autorize os sensores e coloque o aparelho na horizontal. Olhe para baixo e mire por 1,5 s nos botões para se aproximar dos personagens, ouvir falas locais, centralizar ou sair.
- WebXR: use Entrar em VR em um navegador e headset compatíveis. Analógico para caminhar, gatilho para uma fala local. Saída pelo sistema dos óculos.

Shinecon usa duas câmeras com separação virtual de 64 mm. Não inclui correção óptica específica das lentes ou rastreamento de posição. Sensores no celular exigem HTTPS. Validação física no aparelho e nos óculos ainda necessária. Use em área livre e interrompa se sentir desconforto.

## IA online

Copie `.env.example` para `.env` e configure `OPENAI_API_KEY` no servidor. `OPENAI_MODEL` é opcional. Não coloque chaves no navegador ou no Git. Execute `npm start`.

Aproxime-se de alguém fora do modo dos óculos, clique Conversar e digite na caixa de IA. O histórico fica na memória do navegador por personagem e desaparece ao recarregar. As mensagens digitadas são enviadas à OpenAI. Sem chave, a interface informa indisponibilidade; não inventa uma resposta de IA. Voz sintetizada depende das vozes disponíveis no navegador.

No Shinecon e no WebXR, Conversar reproduz falas roteirizadas; a caixa de IA é usada fora dos óculos. Não há reconhecimento de voz.

## Hospedagem

Na Vercel, `vercel.json` publica os arquivos de `public/`, gerados por `build.mjs`, e a função Node `api/chat.js` atende `/api/chat`. O JavaScript 3D roda somente no navegador. Configure a chave como variável de ambiente do servidor da hospedagem para ativar a IA.

GitHub Pages sozinho não executa a função de IA. O servidor local `server.cjs` atende somente localhost. Antes de disponibilizar uma chave de IA a usuários públicos, acrescente autenticação e quotas por usuário; o limite em memória é apenas uma proteção básica de concorrência.

A confirmação de 18 anos é uma autodeclaração, não uma verificação de identidade. Não há multiplayer, pessoas reais ao vivo ou conteúdo sexual explícito.
