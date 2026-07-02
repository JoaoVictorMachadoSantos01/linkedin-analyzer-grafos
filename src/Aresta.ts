import { Vertice } from "./Vertice.js";

export class Aresta {
 // nao preciso do nome da aresta 
  public afinidade: number; // o 'peso' preferiri usar afinidade que vai ser de 1 a 5 
  public verticeA: Vertice; // como nao sao direcionados nao tem origem ou destino igual ao codigo do professor 
  public verticeB: Vertice;

  constructor( // nao vamos precisar de metodo aq 
    afinidade: number,
    verticeOrigem: Vertice,
    verticeDestino: Vertice,
  ) {
    this.afinidade = afinidade;
    this.verticeA = verticeOrigem;
    this.verticeB = verticeDestino;
  }
}
