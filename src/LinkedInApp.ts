import { Grafo } from "./Grafo.js";
import { LinkedInAnalyzer } from "./LinkedInAnalyzer.js";

// ---------------------------------------------------------------
// Monta a rede social (o cenário sugerido no enunciado)
// ---------------------------------------------------------------
const grafo = new Grafo();

// Pessoas (vértices)
const pessoas = [
  "Ana", "Bruno", "Carlos", "Daniela", "Eduardo", "Fernanda", // rede principal
  "Gabriel", "Hugo",     // grupo isolado 1
  "Igor", "Juliana",     // grupo isolado 2
];
for (const nome of pessoas) {
  grafo.adicionaVertice(nome);
}

// Conexões (arestas) com afinidade (peso)
grafo.adicionarAresta(1, "Ana", "Bruno");
grafo.adicionarAresta(2, "Ana", "Carlos");
grafo.adicionarAresta(8, "Ana", "Daniela");
grafo.adicionarAresta(1, "Bruno", "Eduardo");
grafo.adicionarAresta(1, "Carlos", "Eduardo");
grafo.adicionarAresta(5, "Daniela", "Fernanda");
grafo.adicionarAresta(1, "Eduardo", "Fernanda");
grafo.adicionarAresta(1, "Gabriel", "Hugo");
grafo.adicionarAresta(1, "Igor", "Juliana");

// Cria o analisador (Missão 1 — construtor)
const analyzer = new LinkedInAnalyzer(grafo);

// ---------------------------------------------------------------
// Testa cada missão
// ---------------------------------------------------------------

console.log("===== Missão 2: Sugestão de conexões (amigos de 2º grau) =====");
console.log("Sugestões para Ana:");
console.log(analyzer.sugereConexoes("Ana"));
// Esperado: Eduardo (2 amigos em comum) no topo, depois Fernanda (1)

console.log("\n===== Missão 3: Grau de separação =====");
console.log("Ana -> Fernanda:", analyzer.grauDeSeparacao("Ana", "Fernanda")); // 2
console.log("Ana -> Ana:", analyzer.grauDeSeparacao("Ana", "Ana"));           // 0
console.log("Ana -> Igor (isolado):", analyzer.grauDeSeparacao("Ana", "Igor")); // -1

console.log("\n===== Missão 4: Rota de maior afinidade (Dijkstra) =====");
console.log("Ana -> Fernanda:", analyzer.rotaDeMaiorAfinidade("Ana", "Fernanda"));
// Esperado: caminho [Ana, Bruno, Eduardo, Fernanda], custo 3
console.log("Ana -> Gabriel (isolado):", analyzer.rotaDeMaiorAfinidade("Ana", "Gabriel"));
// Esperado: caminho [], custo -1

console.log("\n===== Missão 5: Grupos isolados (sub-redes) =====");
console.log(analyzer.mapeiaGruposIsolados());
// Esperado: 3 grupos — [Ana..Fernanda], [Gabriel, Hugo], [Igor, Juliana]