# Horizonte VR — Life36018

Projeto independente de exploração 3D para público adulto. Dois ambientes inspirados em espaços reais: praça urbana e jardim, com três personagens adultos estilizados, caminhada animada, diálogos roteirizados e voz sintetizada pelo navegador. Sem conteúdo sexual explícito. A confirmação etária é autodeclaração, não verificação de identidade.

## Executar

Requer Node.js. Na pasta deste projeto:

```sh
npm start
```

Abra http://localhost:4180. Não precisa instalar dependências. A biblioteca Three.js está incluída em `vendor`, com licença MIT. Para verificar sintaxe: `npm run check`.

## Controles e óculos

Computador: WASD ou setas para caminhar, arraste para olhar, E para conversar a até 3,2 metros de alguém. Celular: arraste e use as setas na tela. Voltar abre a seleção de ambiente.

Óculos com navegador WebXR: entre na experiência e clique em Entrar em VR. Gatilho inicia uma fala de personagem próximo; analógico move o usuário. As falas em VR dependem da opção de voz. A saída da sessão usa o comando de sistema dos óculos. WebXR exige localhost ou HTTPS e hardware/navegador compatível. O servidor incluído atende apenas o computador local; para óculos, publique os arquivos estáticos em HTTPS. Não há modo de tela dividida para Cardboard/Shinecon.

## Escopo

Protótipo procedural: geometria e iluminação 3D, sem fotorealismo, captura de movimento, pessoas reais, multiplayer ou IA generativa. Diálogos e animações são locais. A voz depende de recursos e vozes instaladas no navegador. Não há coleta de dados nem backend. O rastreamento e os controles precisam de validação no headset de destino. Use em área desobstruída; pare se sentir desconforto.

## Outro repositório

Copie **todo o conteúdo desta pasta** para o repositório `https://github.com/Gizelle-Alcantara/life36018.git`. Nenhum arquivo da pasta superior é necessário. Não inclua o simulador de segurança do trabalho.

## Atualização: praia naturista, Shinecon e IA online

A praia é o ambiente inicial: mar com movimento suave, areia, coqueiros e guarda-sóis. Os quatro personagens são adultos fictícios de 28 a 35 anos, com corpos estilizados sem anatomia íntima detalhada. Não é fotorealista.

**Shinecon:** depois de entrar, escolha Celular · Shinecon, autorize os sensores e use o aparelho na horizontal. Há duas câmeras com separação virtual de 64 mm. Olhe para baixo e mire por 1,5 s nos botões para se aproximar dos personagens, ouvir falas locais, centralizar ou sair. Sem correção óptica específica das lentes ou rastreamento de posição. Sensores exigem HTTPS no celular. Validação física no aparelho ainda pendente.

**IA online:** exige Node.js 22+ e backend Node ativo. Copie `.env.example` para `.env` e preencha OPENAI_API_KEY somente localmente; OPENAI_MODEL pode ser ajustado. Execute `npm start`. Aproxime-se de um personagem fora do modo dos óculos, clique Conversar e envie uma mensagem na caixa de IA. Histórico em memória por personagem, apagado ao recarregar. No Shinecon, o menu Conversar reproduz apenas falas roteirizadas; retire o celular para digitar na caixa de IA. Voz sintetizada depende do navegador. Mensagens digitadas são enviadas à OpenAI; a chave fica no servidor. A configuração exige conta e créditos de API próprios.

GitHub Pages sozinho não executa a rota `/api/chat`. Hospede o servidor Node junto da interface para ativar IA. Antes de disponibilizar o backend publicamente, acrescente autenticação e quotas por usuário; o servidor incluído é um protótipo local. Sem chave configurada, a interface informa indisponibilidade e não simula uma resposta de IA.

As instruções desta atualização substituem as limitações anteriores sobre ausência de tela dividida e backend.
