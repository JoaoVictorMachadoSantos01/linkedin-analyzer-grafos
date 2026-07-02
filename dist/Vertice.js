export class Vertice {
    nome;
    vizinhos;
    constructor(n) {
        this.nome = n;
        this.vizinhos = []; // so inicializamos a lista pois ela comeca vazia 
    }
    adicionaVizinho(vertice) {
        this.vizinhos.push(vertice);
    }
}
//# sourceMappingURL=Vertice.js.map