// 1. Banco de perguntas organizado na sequência da BNCC (6º Ano)
// Os códigos BNCC ficam salvos nos dados, mas a interface prioriza o nome do conteúdo para o aluno.
const quizzesPorTema = {
    misturas: {
        ano: "6º Ano",
        unidade: "Matéria e Energia",
        bncc: "EF06CI01",
        titulo: "1. Misturas Homogêneas e Heterogêneas",
        perguntas: [
            {
                pergunta: "Água com sal totalmente dissolvido forma uma mistura:",
                opcoes: ["Heterogênea", "Homogênea", "Composta por duas fases", "Sólida"],
                correta: 1
            },
            {
                pergunta: "Água e óleo juntos formam uma mistura heterogênea porque:",
                opcoes: ["Têm a mesma cor", "Não se misturam e formam duas fases", "O óleo dissolve totalmente na água", "São duas substâncias sólidas"],
                correta: 1
            },
            {
                pergunta: "Qual das opções abaixo é um exemplo de mistura homogênea no dia a dia?",
                opcoes: ["Água e areia", "Salada de frutas", "Ar atmosférico filtrado", "Granito"],
                correta: 2
            },
            {
                pergunta: "Quantas fases conseguimos enxergar em um copo com água, óleo e areia?",
                opcoes: ["1 fase", "2 fases", "3 fases", "4 fases"],
                correta: 2
            }
        ]
    },
    transformacoes: {
        ano: "6º Ano",
        unidade: "Matéria e Energia",
        bncc: "EF06CI02",
        titulo: "2. Transformações Físicas e Químicas",
        perguntas: [
            {
                pergunta: "Qual dos exemplos abaixo representa uma transformação química?",
                opcoes: ["Amassar uma folha de papel", "Gelo derretendo no copo", "Ferrugem se formando em um prego", "Quebrar um copo de vidro"],
                correta: 2
            },
            {
                pergunta: "Quando queimamos madeira em uma fogueira e ela vira cinzas, ocorre uma transformação:",
                opcoes: ["Apenas física, pois mudou de forma", "Química, pois surgem novas substâncias", "Reversível facilmente", "Que não altera o material"],
                correta: 1
            },
            {
                pergunta: "Qual sinal costuma indicar que ocorreu uma transformação química?",
                opcoes: ["Mudança de cor, cheiro ou liberação de gás", "Mudança apenas de lugar", "Cortar o material ao meio", "Esfriar sem mudar a substância"],
                correta: 0
            },
            {
                pergunta: "Congelar água líquida no congelador é um exemplo de transformação:",
                opcoes: ["Química, pois a água vira outra substância", "Física, pois muda apenas o estado físico", "Irreversível", "Biológica"],
                correta: 1
            }
        ]
    },
    separacao: {
        ano: "6º Ano",
        unidade: "Matéria e Energia",
        bncc: "EF06CI03",
        titulo: "3. Separação de Misturas",
        perguntas: [
            {
                pergunta: "Qual método é ideal para separar uma mistura de areia e água?",
                opcoes: ["Filtração", "Imantação", "Catação", "Evaporação simples do sólido"],
                correta: 0
            },
            {
                pergunta: "Para separar feijão de pedrinhas manualmente, usamos qual técnica?",
                opcoes: ["Destilação", "Peneiração", "Catação", "Decantação"],
                correta: 2
            },
            {
                pergunta: "Como podemos separar limalha de ferro misturada com areia?",
                opcoes: ["Com um coador de café", "Usando um ímã (imantação)", "Esquentando a mistura", "Misturando mais água"],
                correta: 1
            },
            {
                pergunta: "Nas salinas, o sal é obtido da água do mar principalmente por meio da:",
                opcoes: ["Evaporação", "Filtração com peneira", "Catação", "Imantação"],
                correta: 0
            }
        ]
    },
    materiaisSinteticos: {
        ano: "6º Ano",
        unidade: "Matéria e Energia",
        bncc: "EF06CI04",
        titulo: "4. Materiais Sintéticos e Meio Ambiente",
        perguntas: [
            {
                pergunta: "O que caracteriza um material sintético?",
                opcoes: ["É encontrado pronto na natureza", "É produzido ou transformado pelo ser humano", "Só existe em florestas", "Não pode ser reciclado"],
                correta: 1
            },
            {
                pergunta: "Qual destes é um exemplo de material sintético muito usado no dia a dia?",
                opcoes: ["Algodão puro", "Madeira bruta", "Plástico", "Pedra de rio"],
                correta: 2
            },
            {
                pergunta: "Por que o descarte incorreto de plásticos preocupa tanto os cientistas?",
                opcoes: ["Porque eles se decompõem em poucas horas", "Porque demoram centenas de anos para se decompor", "Porque viram alimento para plantas", "Porque desaparecem com a chuva"],
                correta: 1
            },
            {
                pergunta: "Os medicamentos são exemplos de materiais sintéticos associados ao desenvolvimento científico porque:",
                opcoes: ["São todos retirados do plástico", "São desenvolvidos em laboratórios para tratar doenças", "Não passam por testes", "Existem desde antes da humanidade"],
                correta: 1
            }
        ]
    },
    celulas: {
        ano: "6º Ano",
        unidade: "Vida e Evolução",
        bncc: "EF06CI05 • EF06CI06",
        titulo: "5. A Célula como Unidade da Vida",
        perguntas: [
            {
                pergunta: "Qual parte da célula controla a entrada e saída de substâncias?",
                opcoes: ["Núcleo", "Membrana plasmática", "Citoplasma", "Parede celular"],
                correta: 1
            },
            {
                pergunta: "Qual estrutura é exclusiva das células vegetais?",
                opcoes: ["Núcleo", "Mitocôndria", "Cloroplasto", "Membrana plasmática"],
                correta: 2
            },
            {
                pergunta: "Onde fica localizado o material genético (DNA) da célula?",
                opcoes: ["Núcleo", "Citoplasma", "Ribossomo", "Vacúolo"],
                correta: 0
            },
            {
                pergunta: "Um conjunto de células semelhantes que trabalham juntas forma um:",
                opcoes: ["Órgão", "Sistema", "Tecido", "Organismo"],
                correta: 2
            }
        ]
    },
    sistemaNervoso: {
        ano: "6º Ano",
        unidade: "Vida e Evolução",
        bncc: "EF06CI07 • EF06CI10",
        titulo: "6. Sistema Nervoso e Substâncias Psicoativas",
        perguntas: [
            {
                pergunta: "Qual é a principal função do sistema nervoso no corpo humano?",
                opcoes: [
                    "Bombear sangue para todo o organismo.",
                    "Coordenar ações voluntárias e involuntárias, além de captar estímulos.",
                    "Realizar a digestão química dos alimentos.",
                    "Produzir glóbulos vermelhos."
                ],
                correta: 1,
                explicacao: "O sistema nervoso capta informações do ambiente e do próprio corpo, processa esses sinais e coordena nossas respostas e movimentos."
            },
            {
                pergunta: "Quais são os dois principais órgãos que formam o Sistema Nervoso Central (SNC)?",
                opcoes: [
                    "Coração e pulmões.",
                    "Encéfalo e medula espinal.",
                    "Nervos e gânglios.",
                    "Estômago e intestino."
                ],
                correta: 1,
                explicacao: "O Sistema Nervoso Central é composto pelo encéfalo (que inclui o cérebro, o cerebelo e o tronco encefálico) e pela medula espinal, protegidos pelo crânio e pela coluna vertebral."
            },
            {
                pergunta: "Ao encostar a mão sem querer em uma panela quente e puxá-la imediatamente, esse movimento rápido é chamado de:",
                opcoes: [
                    "Ato reflexo.",
                    "Movimento voluntário planejado.",
                    "Digestão mecânica.",
                    "Respiração celular."
                ],
                correta: 0,
                explicacao: "No ato reflexo, a medula espinal envia uma resposta rápida diretamente aos músculos, antes mesmo da informação chegar totalmente ao cérebro, ajudando a evitar lesões."
            },
            {
                pergunta: "Por que substâncias psicoativas (como álcool e outras drogas) alteram o comportamento e os reflexos?",
                opcoes: [
                    "Porque atuam diretamente no sistema nervoso, alterando a comunicação entre os neurônios.",
                    "Porque aumentam a absorção de água no intestino.",
                    "Porque fortalecem os músculos esqueléticos.",
                    "Porque aceleram apenas o crescimento dos ossos."
                ],
                correta: 0,
                explicacao: "As substâncias psicoativas interferem no funcionamento do sistema nervoso central, podendo reduzir reflexos, atenção e capacidade de julgamento."
            }
        ]
    },
    visaoELentes: {
        ano: "6º Ano",
        unidade: "Vida e Evolução",
        bncc: "EF06CI08",
        titulo: "7. Visão e Lentes Corretivas",
        perguntas: [
            {
                pergunta: "Qual estrutura do olho funciona como uma lente natural que ajuda a focar a luz na retina?",
                opcoes: [
                    "Íris",
                    "Pupila",
                    "Cristalino",
                    "Nervo óptico"
                ],
                correta: 2,
                explicacao: "O cristalino ajusta seu formato para focar a luz corretamente sobre a retina, permitindo que enxerguemos objetos de perto e de longe."
            },
            {
                pergunta: "Uma pessoa que tem dificuldade para enxergar objetos distantes (miopia) geralmente usa qual tipo de lente corretiva?",
                opcoes: [
                    "Lente convergente (convexa)",
                    "Lente divergente (côncava)",
                    "Espelho plano",
                    "Lente opaca"
                ],
                correta: 1,
                explicacao: "Na miopia, a imagem se forma antes da retina. A lente divergente (côncava) espalha um pouco os raios de luz para que o foco caia exatamente na retina."
            },
            {
                pergunta: "Qual é a função da pupila no olho humano?",
                opcoes: [
                    "Levar a imagem até o cérebro.",
                    "Controlar a quantidade de luz que entra no olho, abrindo ou fechando conforme a claridade.",
                    "Proteger a parte externa do olho como uma tampa.",
                    "Produzir lágrimas para lubrificar o olho."
                ],
                correta: 1,
                explicacao: "A pupila é a abertura no centro da íris. Em ambientes escuros ela se dilata para captar mais luz, e em locais muito claros ela se contrai."
            },
            {
                pergunta: "Na hipermetropia, a pessoa tem mais dificuldade para enxergar de perto. Qual lente corrige esse problema?",
                opcoes: [
                    "Lente divergente (côncava).",
                    "Lente convergente (convexa).",
                    "Vidro escuro comum.",
                    "Espelho côncavo."
                ],
                correta: 1,
                explicacao: "Na hipermetropia, a imagem se formaria atrás da retina. A lente convergente (convexa) aproxima os raios de luz para que o foco aconteça exatamente na retina."
            }
        ]
    },
    sistemaLocomotor: {
        ano: "6º Ano",
        unidade: "Vida e Evolução",
        bncc: "EF06CI09",
        titulo: "8. Sistema Locomotor",
        perguntas: [
            {
                pergunta: "A locomoção humana depende da ação integrada entre quais sistemas?",
                opcoes: [
                    "Digestório e respiratório.",
                    "Muscular, esquelético e nervoso.",
                    "Circulatório e urinário.",
                    "Reprodutor e endócrino."
                ],
                correta: 1,
                explicacao: "O sistema nervoso envia o comando, os músculos se contraem e relaxam, e os ossos (ligados pelas articulações) funcionam como alavancas para gerar o movimento."
            },
            {
                pergunta: "Qual é a função dos tendões no sistema locomotor?",
                opcoes: [
                    "Unir um osso ao outro nas articulações.",
                    "Produzir cálcio para fortalecer o esqueleto.",
                    "Ligar os músculos aos ossos, transmitindo a força da contração.",
                    "Proteger o cérebro dentro do crânio."
                ],
                correta: 2,
                explicacao: "Os tendões prendem os músculos aos ossos; já os ligamentos são responsáveis por unir os ossos entre si nas articulações."
            },
            {
                pergunta: "Como se chamam as regiões onde dois ou mais ossos se encontram, permitindo o movimento do corpo?",
                opcoes: [
                    "Tendões.",
                    "Articulações.",
                    "Neurônios.",
                    "Fibras musculares."
                ],
                correta: 1,
                explicacao: "As articulações (como joelho, cotovelo e ombro) conectam os ossos e, junto com as cartilagens e ligamentos, permitem movimentos suaves."
            },
            {
                pergunta: "Além de permitir a locomoção, qual outra função importante o sistema esquelético desempenha?",
                opcoes: [
                    "Proteger órgãos vitais, como o cérebro, o coração e os pulmões.",
                    "Realizar a digestão das proteínas.",
                    "Filtrar o sangue para formar a urina.",
                    "Trocar gás oxigênio por gás carbônico."
                ],
                correta: 0,
                explicacao: "O crânio protege o encéfalo, a coluna vertebral protege a medula espinal e a caixa torácica (costelas e esterno) protege o coração e os pulmões."
            }
        ]
    }, camadasDaTerra: {
        ano: "6º Ano",
        unidade: "Terra e Universo",
        bncc: "EF06CI11",
        titulo: "9. Camadas da Terra",
        perguntas: [
            {
                pergunta: "Quais são as três principais camadas internas da Terra, de fora para dentro?",
                opcoes: [
                    "Manto, núcleo e crosta.",
                    "Crosta, manto e núcleo.",
                    "Núcleo, crosta e atmosfera.",
                    "Litosfera, hidrosfera e biosfera."
                ],
                correta: 1,
                explicacao: "A Terra é dividida em crosta (camada mais externa e sólida), manto (camada intermediária, onde há o magma) e núcleo (região central, muito quente e densa)."
            },
            {
                pergunta: "Qual é a camada externa da Terra onde vivemos, formada por rochas sólidas?",
                opcoes: [
                    "Núcleo interno.",
                    "Manto.",
                    "Crosta terrestre.",
                    "Atmosfera."
                ],
                correta: 2,
                explicacao: "A crosta terrestre é a camada mais fina e superficial do planeta, formando os continentes e o fundo dos oceanos."
            },
            {
                pergunta: "A camada gasosa que envolve a Terra, protegendo os seres vivos e fornecendo o ar que respiramos, é chamada de:",
                opcoes: [
                    "Hidrosfera.",
                    "Atmosfera.",
                    "Litosfera.",
                    "Núcleo."
                ],
                correta: 1,
                explicacao: "A atmosfera é a camada de gases ao redor do planeta, essencial para a respiração, o controle da temperatura e a proteção contra radiações solares nocivas."
            },
            {
                pergunta: "O conjunto de todas as águas do planeta (oceanos, rios, lagos, geleiras e águas subterrâneas) forma a:",
                opcoes: [
                    "Litosfera.",
                    "Atmosfera.",
                    "Hidrosfera.",
                    "Crosta."
                ],
                correta: 2,
                explicacao: "A hidrosfera reúne toda a água da Terra nos estados líquido, sólido e gasoso."
            }
        ]
    },
    rochasEFosseis: {
        ano: "6º Ano",
        unidade: "Terra e Universo",
        bncc: "EF06CI12",
        titulo: "10. Rochas e Fósseis",
        perguntas: [
            {
                pergunta: "Como são chamadas as rochas formadas pelo resfriamento e solidificação do magma ou lava vulcânica?",
                opcoes: [
                    "Rochas sedimentares.",
                    "Rochas metamórficas.",
                    "Rochas magmáticas (ou ígneas).",
                    "Fósseis."
                ],
                correta: 2,
                explicacao: "As rochas magmáticas (como o granito e o basalto) surgem quando o magma se resfria e endurece no interior ou na superfície da Terra."
            },
            {
                pergunta: "Em qual tipo de rocha os fósseis são encontrados com muito mais frequência?",
                opcoes: [
                    "Rochas sedimentares.",
                    "Rochas magmáticas.",
                    "Metais puros.",
                    "Lava vulcânica recente."
                ],
                correta: 0,
                explicacao: "As rochas sedimentares se formam em camadas ao longo de milhões de anos, podendo soterrar e preservar restos ou vestígios de seres vivos antigos."
            },
            {
                pergunta: "O que são fósseis?",
                opcoes: [
                    "Qualquer pedra brilhante encontrada em rios.",
                    "Restos ou vestígios de seres vivos antigos preservados em rochas.",
                    "Apenas ossos de dinossauros modernos.",
                    "Rochas formadas dentro de vulcões."
                ],
                correta: 1,
                explicacao: "Fósseis podem ser ossos, conchas, folhas, pegadas ou qualquer vestígio de organismos que viveram há milhares ou milhões de anos."
            },
            {
                pergunta: "Qual é o nome da rocha que se forma quando outra rocha já existente sofre grande calor e pressão no interior da Terra?",
                opcoes: [
                    "Rocha sedimentar.",
                    "Rocha metamórfica.",
                    "Areia.",
                    "Rocha magmática."
                ],
                correta: 1,
                explicacao: "As rochas metamórficas (como o mármore e o gnaisse) passam por transformações em sua estrutura devido à alta temperatura e pressão, sem chegar a derreter completamente."
            }
        ]
    },
    formaEMovimentosDaTerra: {
        ano: "6º Ano",
        unidade: "Terra e Universo",
        bncc: "EF06CI13 • EF06CI14",
        titulo: "11. Forma e Movimentos da Terra",
        perguntas: [
            {
                pergunta: "Qual é o nome do movimento que a Terra realiza ao girar em torno do seu próprio eixo, dando origem aos dias e às noites?",
                opcoes: [
                    "Translação.",
                    "Rotação.",
                    "Órbita.",
                    "Precessão."
                ],
                correta: 1,
                explicacao: "A rotação leva cerca de 24 horas para ser completada e faz com que diferentes regiões da Terra fiquem iluminadas pelo Sol alternadamente."
            },
            {
                pergunta: "O movimento de translação da Terra ao redor do Sol dura aproximadamente quanto tempo?",
                opcoes: [
                    "24 horas.",
                    "30 dias.",
                    "365 dias e 6 horas (um ano).",
                    "7 dias."
                ],
                correta: 2,
                explicacao: "Essas 6 horas extras se somam e, a cada 4 anos, formam um dia a mais (29 de fevereiro) no ano bissexto."
            },
            {
                pergunta: "Por que as estações do ano (primavera, verão, outono e inverno) acontecem?",
                opcoes: [
                    "Apenas porque a Terra fica mais perto do Sol no verão.",
                    "Por causa da inclinação do eixo da Terra somada ao movimento de translação.",
                    "Porque o Sol muda de tamanho ao longo do ano.",
                    "Porque a Lua bloqueia a luz solar durante o inverno."
                ],
                correta: 1,
                explicacao: "A inclinação do eixo terrestre faz com que cada hemisfério receba mais ou menos luz solar direta em diferentes épocas do ano durante a translação."
            },
            {
                pergunta: "Por que vemos o Sol 'nascer' a leste e se 'pôr' a oeste todos os dias?",
                opcoes: [
                    "Porque o Sol gira rapidamente ao redor da Terra.",
                    "Porque a Terra gira em torno de si mesma (rotação) no sentido de oeste para leste.",
                    "Porque as nuvens empurram a luz do Sol.",
                    "Porque a Lua puxa o Sol durante a noite."
                ],
                correta: 1,
                explicacao: "Esse é um movimento aparente do Sol no céu, causado pela rotação da Terra de oeste para leste."
            }
        ]
    }
};



// 2. Variáveis de controle
let temaAtual = null;
let indiceAtual = 0;
let pontuacao = 0;

// 3. Elementos do HTML
const secSelecao = document.getElementById("selecao-tema");
const listaTemas = document.getElementById("lista-temas");
const secQuiz = document.getElementById("quiz-container");
const elTituloTema = document.getElementById("titulo-tema");
const elProgresso = document.getElementById("progresso-quiz");
const elPergunta = document.getElementById("pergunta");
const elOpcoes = document.getElementById("opcoes");
const elFeedback = document.getElementById("feedback");
const elInfoBncc = document.getElementById("info-bncc");
const btnProxima = document.getElementById("btn-proxima");
const btnVoltarTemas = document.getElementById("btn-voltar-temas");

// 4. Cria os botões de conteúdo automaticamente
function carregarTemas() {
    listaTemas.innerHTML = "";
    Object.keys(quizzesPorTema).forEach(chave => {
        const tema = quizzesPorTema[chave];
        const botao = document.createElement("button");
        botao.className = "btn-tema";
        botao.innerHTML = `
            <strong class="tema-nome">${tema.titulo}</strong>
            <small class="tema-unidade">${tema.unidade} • ${tema.perguntas.length} perguntas</small>
        `;
        botao.addEventListener("click", () => iniciarQuiz(chave));
        listaTemas.appendChild(botao);
    });
}

// 5. Inicia o quiz do conteúdo escolhido
function iniciarQuiz(chaveTema) {
    temaAtual = quizzesPorTema[chaveTema];
    indiceAtual = 0;
    pontuacao = 0;

    secSelecao.hidden = true;
    secQuiz.hidden = false;
    elTituloTema.textContent = temaAtual.titulo;
    elInfoBncc.textContent = `${temaAtual.ano} • ${temaAtual.unidade} • Habilidade BNCC: ${temaAtual.bncc}`;

    mostrarPergunta();
}

// 6. Mostra a pergunta atual
function mostrarPergunta() {
    const atual = temaAtual.perguntas[indiceAtual];
    elProgresso.textContent = `Pergunta ${indiceAtual + 1} de ${temaAtual.perguntas.length}`;
    elPergunta.textContent = atual.pergunta;
    elOpcoes.innerHTML = "";
    elFeedback.textContent = "";
    btnProxima.hidden = true;

    atual.opcoes.forEach((opcao, index) => {
        const botao = document.createElement("button");
        botao.textContent = opcao;
        botao.addEventListener("click", () => verificarResposta(index, botao));
        elOpcoes.appendChild(botao);
    });
}

// 7. Verifica a resposta
function verificarResposta(indexEscolhido, botaoClicado) {
    const atual = temaAtual.perguntas[indiceAtual];
    const todosBotoes = elOpcoes.querySelectorAll("button");
    todosBotoes.forEach(btn => btn.disabled = true);

    const extra = atual.explicacao ? ` — ${atual.explicacao}` : "";

    if (indexEscolhido === atual.correta) {
        pontuacao++;
        elFeedback.textContent = `✅ Correto!${extra}`;
        botaoClicado.style.borderColor = "#4ade80";
    } else {
        elFeedback.textContent = `❌ Quase! A resposta certa era: ${atual.opcoes[atual.correta]}${extra}`;
        botaoClicado.style.borderColor = "#f87171";
        todosBotoes[atual.correta].style.borderColor = "#4ade80";
    }

    btnProxima.hidden = false;
}

// 8. Eventos dos botões
btnProxima.addEventListener("click", () => {
    indiceAtual++;
    if (indiceAtual < temaAtual.perguntas.length) {
        mostrarPergunta();
    } else {
        elProgresso.textContent = "Concluído";
        elPergunta.textContent = `Fim do Quiz! Você acertou ${pontuacao} de ${temaAtual.perguntas.length} perguntas.`;
        elOpcoes.innerHTML = "";
        elFeedback.textContent = pontuacao === temaAtual.perguntas.length
            ? "🎉 Mandou muito bem! Gabaritou o conteúdo!"
            : "👏 Bom trabalho! Que tal revisar ou tentar outro conteúdo?";
        btnProxima.hidden = true;
    }
});

btnVoltarTemas.addEventListener("click", () => {
    secQuiz.hidden = true;
    secSelecao.hidden = false;
});

// Inicializa a tela de conteúdos
carregarTemas();
