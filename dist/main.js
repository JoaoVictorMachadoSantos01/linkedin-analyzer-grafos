import { Grafo } from "./Grafo.js";
const grafo = new Grafo();
grafo.adicionaVertice("Ana");
grafo.adicionaVertice("Bruno");
grafo.adicionaVertice("Carlos");
grafo.adicionarAresta(1, "Ana", "Bruno");
grafo.adicionarAresta(2, "Ana", "Carlos");
const ana = grafo.vertices.get("Ana");
console.log("Vizinhos da Ana:", ana?.vizinhos.map(v => v.nome));
//# sourceMappingURL=main.js.map