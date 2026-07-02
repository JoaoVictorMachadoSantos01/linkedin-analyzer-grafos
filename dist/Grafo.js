import { Vertice } from "./Vertice.js";
import { Aresta } from "./Aresta.js";
export class Grafo {
    vertices;
    arestas;
    constructor() {
        this.vertices = new Map();
        this.arestas = [];
    }
    adicionaVertice(nome) {
        // o nome chega aq no metodo do grafo como parametro
        const novovertice = new Vertice(nome); // esse mesmo nome vai pro construtor do Vewrtice
        this.vertices.set(nome, novovertice); // esse mesmo nome vira a chave do Map
    }
    adicionarAresta(afinidade, primeironome, segundonome) {
        const v1 = this.vertices.get(primeironome);
        const v2 = this.vertices.get(segundonome);
        if (!v1 || !v2) {
            throw new Error(`Vértice não encontrado: ${primeironome} ou ${segundonome}`);
        }
        const novaAresta = new Aresta(afinidade, v1, v2);
        this.arestas.push(novaAresta);
        v1.adicionaVizinho(v2);
        v2.adicionaVizinho(v1);
    }
}
//# sourceMappingURL=Grafo.js.map