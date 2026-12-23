// 1. Lista de perguntas do Quiz
const perguntas = [
    {
        pergunta: "Qual é o planeta conhecido como o 'Planeta Vermelho'?",
        opcoes: ["Vénus", "Marte", "Júpiter", "Saturno"],
        correta: 1 // índice 1 = "Marte" (a contagem começa no 0)
    },
    {
        pergunta: "Qual é o estado físico da água a 100 °C (ao nível do mar)?",
        opcoes: ["Sólido", "Líquido", "Gasoso", "Plasma"],
        correta: 2
    },
    {
        pergunta: "Qual órgão do corpo humano é responsável por bombear o sangue?",
        opcoes: ["Pulmão", "Cérebro", "Fígado", "Coração"],
        correta: 3
    }
];

// 2. Variáveis de controlo
let indiceAtual = 0;
let pontuacao = 0;

// 3. Buscar os elementos do HTML
const elPergunta = document.getElementById("pergunta");
const elOpcoes = document.getElementById("opcoes");
const elFeedback = document.getElementById("feedback");
const btnProxima = document.getElementById("btn-proxima");

// 4. Função para mostrar a pergunta atual
function mostrarPergunta() {
    const atual = perguntas[indiceAtual];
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

// 5. Função para verificar se o aluno acertou
function verificarResposta(indexEscolhido, botaoClicado) {
    const atual = perguntas[indiceAtual];
    const todosBotoes = elOpcoes.querySelectorAll("button");

    // Bloqueia todos os botões depois da escolha
    todosBotoes.forEach(btn => btn.disabled = true);

    if (indexEscolhido === atual.correta) {
        pontuacao++;
        elFeedback.textContent = "✅ Correto!";
        botaoClicado.style.borderColor = "#4ade80";
    } else {
        elFeedback.textContent = `❌ Quase! A resposta certa era: ${atual.opcoes[atual.correta]}`;
        botaoClicado.style.borderColor = "#f87171";
    }

    btnProxima.hidden = false;
}

// 6. Botão de avançar
btnProxima.addEventListener("click", () => {
    indiceAtual++;
    if (indiceAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        elPergunta.textContent = `Fim do Quiz! Acertaste ${pontuacao} de ${perguntas.length} perguntas.`;
        elOpcoes.innerHTML = "";
        elFeedback.textContent = "";
        btnProxima.hidden = true;
    }
});

// Inicia o quiz assim que a página abre
mostrarPergunta();