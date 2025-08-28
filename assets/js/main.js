const simuladores = [
  { file: "arvore_decisao_simulator_1.html", title: "Árvore de Decisão Básica", desc: "Simulador simples de árvore (Gini, MSE)" },
  { file: "decision_tree_web_simulator_classificacao_regressao.html", title: "Árvore de Decisão Completa", desc: "Visual moderno com classificação e regressão" },
  { file: "knn_web_simulator_html_js_classificacao_regressao.html", title: "KNN Classificação e Regressão", desc: "Simulador de KNN 2D com parâmetros k, métrica e ponderação" },
  { file: "regressao.html", title: "Regressões (Linear, Polinomial, Logística)", desc: "Explore diferentes tipos de regressão" },
  { file: "rede_neural.html", title: "Rede Neural Interativa", desc: "Simulador de rede neural artificial" },
  { file: "floresta_aleatoria_simulator.html", title: "Florestas Aleatórias Interativa", desc: "Simulador de Florestas Aleatóriasa" }
];

const grid = document.getElementById("simuladorGrid");
const input = document.getElementById("searchInput");

function renderCards(filtro = "") {
  grid.innerHTML = "";
  simuladores
    .filter(s => s.title.toLowerCase().includes(filtro.toLowerCase()))
    .forEach(sim => {
      const card = document.createElement("div");
      card.className = "bg-gray-800 rounded-xl p-6 shadow hover:shadow-lg transition";
      card.innerHTML = `
        <h2 class="text-xl font-bold text-cyan-400 mb-2">${sim.title}</h2>
        <p class="text-gray-400 mb-4 text-sm">${sim.desc}</p>
        <a href="simulador.html?s=${sim.file}" class="inline-block mt-auto bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded">Abrir Simulador</a>
      `;
      grid.appendChild(card);
    });
}

input.addEventListener("input", e => renderCards(e.target.value));
renderCards();