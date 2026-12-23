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

    if (indexEscolhido === atual.correta) {
        pontuacao++;
        elFeedback.textContent = "✅ Correto!";
        botaoClicado.style.borderColor = "#4ade80";
    } else {
        elFeedback.textContent = `❌ Quase! A resposta certa era: ${atual.opcoes[atual.correta]}`;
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
