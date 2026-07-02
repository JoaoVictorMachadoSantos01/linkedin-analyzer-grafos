import { Vertice } from "./Vertice.js";
import { Aresta } from "./Aresta.js";
type ResultadoCaminho = { caminho: string[]; custo: number };

export class Grafo {
  vertices: Map<string, Vertice>;
  arestas: Aresta[];

  constructor() {
    this.vertices = new Map();
    this.arestas = [];
  }

  adicionaVertice(nome: string) { // o nome chega aq no metodo do grafo como parametro
    
    const novovertice = new Vertice(nome); // esse mesmo nome vai pro construtor do Vewrtice
    this.vertices.set(nome, novovertice); // esse mesmo nome vira a chave do Map
  }

  adicionarAresta(
    afinidade: number,
    primeironome: string,
    segundonome: string,
  ) {
    const v1 = this.vertices.get(primeironome);
    const v2 = this.vertices.get(segundonome);

    if (!v1 || !v2) { // verifica se os vertices existem, se nao existir nenhum dos dois da erro
      throw new Error(
        `Vértice não encontrado: ${primeironome} ou ${segundonome}`,
      );
    }

    const novaAresta = new Aresta(afinidade, v1, v2);
    this.arestas.push(novaAresta);

    v1.adicionaVizinho(v2);
    v2.adicionaVizinho(v1);
  }

pesoEntre(nomeA: string, nomeB: string): number {
  for (const aresta of this.arestas) {
    // checa as DUAS ordens, porque o grafo é não-direcionado
    if (
      (aresta.verticeA.nome === nomeA && aresta.verticeB.nome === nomeB) ||
      (aresta.verticeA.nome === nomeB && aresta.verticeB.nome === nomeA)
    ) {
      return aresta.afinidade;
    }
  }
  return Infinity; // não achou aresta ligando os dois
}

dijkstra(nomeOrigem: string, nomeDestino: string): ResultadoCaminho { // missao 4

  // 

  // 1a. distancias: Map<string, number>  (menor custo conhecido até cada pessoa)
  const distancias = new Map<string, number>();
  // 1b. anteriores: Map<string, string>  (quem veio antes de cada um, pra reconstruir o caminho)
  const anteriores = new Map<string, string>();
  // 1c. visitados:  Set<string>          (quem já foi fechado)
  const visitados = new Set<string>();
  


  // inicializar distancias:
  //   Todo mundo começa com Infinity, MENOS a origem, que começa em 0.
  for (const nome of this.vertices.keys()) { // keys() retorna um iterador com os nomes dos vertices, que sao as chaves do Map
  distancias.set(nome, Infinity); // define o valor inicial de cada vertice como Infinity
}
  
  
  
distancias.set(nomeOrigem, 0); // aq sobrescreve o valor do vertice de origem para 0, pq o custo de ir de um vertice para ele mesmo é 0


// 
  while (visitados.size < this.vertices.size) { // enquanto o tamanho do Set de visitados for menor que o tamanho do Map de vertices, continua o laço

    
    let atual: string | null = null; // vai guardar o nome do vértice atual (o que tem a menor distância)
    let menorDist = Infinity; // vai guardar a menor distância encontrada até agora

    for (const [nome, dist] of distancias) {
      // se esse nome ainda NÃO foi visitado E tem distância menor que a menor achada até agora:
      
     
      if (!visitados.has(nome) && dist < menorDist) {
        menorDist = dist;
        atual = nome;
      }
    }

    // se atual continuou null, ninguém alcançável sobrou → pare o laço (break)
    if (atual === null) {
      break;
    }

    // marque 'atual' como visitado
    visitados.add(atual);

    //  RELAXAR OS VIZINHOS
    
    const verticeAtual = this.vertices.get(atual)!;

    // para cada vizinho de verticeAtual.vizinhos:
    for (const vizinho of verticeAtual.vizinhos) {
  if (visitados.has(vizinho.nome)) {
    continue;
  }
  const peso = this.pesoEntre(atual, vizinho.nome);

  const novoCusto = distancias.get(atual)! + peso;
  if (novoCusto < distancias.get(vizinho.nome)!) {
    distancias.set(vizinho.nome, novoCusto);
    anteriores.set(vizinho.nome, atual);
  }
}
  }
  
   // se o destino ficou inalcançável (custo infinito), retorna -1 e caminho vazio
  if (distancias.get(nomeDestino) === Infinity) {
    return { caminho: [], custo: -1 };
  }

  //  reconstruir o caminho seguindo 'anteriores' de trás pra frente
  const caminho: string[] = [];
  let passo: string | undefined = nomeDestino;

  while (passo !== undefined) {
    // coloque 'passo' no INÍCIO do caminho (pra ficar na ordem certa no fim)
    caminho.unshift(passo);
    // avance pro anterior: passo = anteriores.get(passo)
    passo = anteriores.get(passo);
  }

  // retornar o resultado real
  return { caminho: caminho, custo: distancias.get(nomeDestino)! };
}






























// Percorre o grafo em largura (BFS) a partir de uma pessoa,
// imprimindo o nome de cada um na ordem em que é visitado.
bfs(nomeInicial: string) {

  //  pega o vértice inicial no Map usando o nome.
    const verticeInicial = this.vertices.get(nomeInicial); 

 

   if (verticeInicial === undefined) { //teste para ver se o vertice existe, se nao existir da erro
      throw new Error(
        `Vértice não encontrado: ${nomeInicial}`,
      );
    }

 

   const fila : Vertice[] = [];
   fila.push(verticeInicial);

  

  const visitados = new Set<string>(); // cria um Set de strings para guardar os nomes dos vertices visitados
  visitados.add(verticeInicial.nome); // adiciona o nome do vertice inicial ao Set de visitados
  
  

  
  while (fila.length > 0) { // enquanto a fila nao estiver vazia, continua o loop
     

  
 

   
const atual = fila.shift()!; // remove o primeiro elemento da fila e guarda na variavel atual



console.log("vertice atual: " ,atual.nome); // imprime o nome do vertice atual , essa vai ser a ordem de visita do BFS

for (const vizinhos of atual.vizinhos) { // percorre os vizinhos do vertice atual
    
    //     Para cada vizinho:
    //       - se ele AINDA NÃO está em visitados:

if (!visitados.has(vizinhos.nome)) { // verifica se o vizinho ja foi visitado

      visitados.add(vizinhos.nome); // se nao foi visitado, adiciona o nome do vizinho ao Set de visitados
      fila.push(vizinhos); // adiciona o vizinho na fila para ser visitado depois
    }

  }
 
} // fim do while


} // fim do metodo bfs



} // fim da classe Grafo

