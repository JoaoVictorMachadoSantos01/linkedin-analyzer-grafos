import { Vertice } from "./Vertice.js";
export class Aresta {
    // nao preciso do nome da aresta 
    afinidade; // o 'peso' preferiri usar afinidade que vai ser de 1 a 5 
    verticeA; // como nao sao direcionados nao tem origem ou destino igual ao codigo do professor 
    verticeB;
    constructor(// nao vamos precisar de metodo aq 
    afinidade, verticeOrigem, verticeDestino) {
        this.afinidade = afinidade;
        this.verticeA = verticeOrigem;
        this.verticeB = verticeDestino;
    }
}
//# sourceMappingURL=Aresta.js.map