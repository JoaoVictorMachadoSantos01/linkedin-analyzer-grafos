export class Vertice {
  public nome: string;
  public vizinhos: Vertice[];

  constructor(n: string) { // construtor
    this.nome = n;
    this.vizinhos = []; // so inicializamos a lista pois ela comeca vazia 
  }

  adicionaVizinho(vertice: Vertice) { //metodo
    this.vizinhos.push(vertice);
  }
}
































