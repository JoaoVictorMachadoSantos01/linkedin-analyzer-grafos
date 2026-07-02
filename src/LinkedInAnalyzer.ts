import { Grafo } from "./Grafo.js";
import { Vertice } from "./Vertice.js";

type Sugestao = { nome: string; amigosEmComum: number };
type ResultadoCaminho = { caminho: string[]; custo: number };

export class LinkedInAnalyzer {
  grafo: Grafo;

  constructor(grafo: Grafo) {  //missao 1 
    
    this.grafo = grafo; 
  }


sugereConexoes(nomePessoa: string): Sugestao[] { //missao 2

  // pega o vértice da pessoa no grafo (this.grafo.vertices.get).
  //          se não existir, retorne [] (lista vazia).
  const pessoa = this.grafo.vertices.get(nomePessoa);
 
  if (!pessoa) { // se nao existir a pessoa no grafo, retorna lista vazia
    return [];
  }


  const amigosDiretos = new Set<string>(); // percorre os vizinhos da pessoa (pessoa.vizinhos) e adicione o nome de cada um no Set "amigosDiretos"
  for (const amigo of pessoa.vizinhos) {
    amigosDiretos.add(amigo.nome);
  }

  //  cria e um Map<string, number> chamado "contagem"
  //          (candidato -> quantos amigos em comum)
 const contagem = new Map<string, number>();

  

for (const amigo of pessoa.vizinhos) {
    for (const candidato of amigo.vizinhos) {
        if (candidato.nome === pessoa.nome) {  // verifica se o candidato é a mesma pessoa, se for, pula
            continue;
        }
        if (amigosDiretos.has(candidato.nome)) { // verifica se o candidato ja é amigo direto, se for, pula
            continue;
        }
        const count = contagem.get(candidato.nome) ?? 0; // pega a contagem atual do candidato, se nao existir, retorna 0
        contagem.set(candidato.nome, count + 1); // soma 1 na contagem do candidato e atualiza o Map
    }
}

  //  transforma o Map "contagem" numa lista de Sugestao.
  //          
const sugestoes: Sugestao[] = [];
for(const [nome, amigosEmComum] of contagem) {
    sugestoes.push({ nome: nome, amigosEmComum: amigosEmComum });
}

  // ordene a lista por amigosEmComum decrescente 

 sugestoes.sort((a, b) => b.amigosEmComum - a.amigosEmComum);

 
  return sugestoes;
}



grauDeSeparacao(nomeOrigem: string, nomeDestino: string): number { // Missao 3
   

    //  pega o vértice de origem no grafo.
    const origem = this.grafo.vertices.get(nomeOrigem);

    // Cheque se existe; se não existir, pode retornar -1 (não tem caminho).
    if (origem === undefined) {
      return -1;
    }

    // cria a FILA (Vertice[]) e coloque a origem nela.
    const fila: Vertice[] = [origem];

    //  cria um Map<string, number> chamado "distancias".
    const distancias = new Map<string, number>();
    // Marca a origem com distância 0 (ela está a 0 passos de si mesma).
    distancias.set(origem.nome, 0);

    //  while (fila não vazia):
    while (fila.length > 0) {
      const atual = fila.shift()!;
      if (atual.nome === nomeDestino) {
        return distancias.get(atual.nome)!;
      }

      for (const vizinho of atual.vizinhos) {
        if (!distancias.has(vizinho.nome)) { // se o vizinho ainda não foi visitado (não tem distância registrada)
          const novaDistancia = distancias.get(atual.nome)! + 1; // a distância do vizinho é a distância do atual + 1
          distancias.set(vizinho.nome, novaDistancia); // registra a distância do vizinho
          fila.push(vizinho); // adiciona o vizinho na fila para visitar depois
        }
      }
    }
    return -1;
  }



rotaDeMaiorAfinidade(nomeOrigem: string, nomeDestino: string): ResultadoCaminho {
    return this.grafo.dijkstra(nomeOrigem, nomeDestino);
 
}






private coletaGrupo(inicial: Vertice): string[] { //missao 5 

  
  

  const grupo: string[] = []; //  cria a lista que vai guardar os nomes do grupo: string[]
  const visitados = new Set<string>(); //    e um Set<string> de visitados 

  
  
  const fila: Vertice[] = [inicial]; //  fila (Vertice[]) começa com o "inicial"
  visitados.add(inicial.nome); //    marca inicial como visitado (.add no Set)

 
  while (fila.length > 0) {
    const atual = fila.shift()!;
    grupo.push(atual.nome);

    for (const vizinho of atual.vizinhos) {
      if (!visitados.has(vizinho.nome)) {
        visitados.add(vizinho.nome);
        fila.push(vizinho);
      }
     }
 

      

  
}
 return grupo; 
}



mapeiaGruposIsolados(): string[][] { //missao 5

  // 1. crie a lista de grupos: string[][]  (lista de listas)
  const grupos: string[][] = [];
  const jaAgrupados = new Set<string>(); //    e um Set<string> global de "já agrupados"

  // 2. percorra todas as pessoas do grafo:
     for (const vertice of this.grafo.vertices.values()) {
        if (!jaAgrupados.has(vertice.nome)) {
          const grupo = this.coletaGrupo(vertice);
          grupos.push(grupo);
          for (const nome of grupo) {
            jaAgrupados.add(nome);
          }
        }
  //       se vertice.nome NÃO está em "já agrupados":
  //          - chame coletaGrupo(vertice) → recebe a lista do grupo dele
  //          - adicione esse grupo na lista de grupos (.push)
  //          - marque TODOS os nomes desse grupo como "já agrupados"
  //            (percorra o grupo e dê .add no Set pra cada nome)
    }

  // 3. retorne a lista de grupos
  return grupos;
}



} // fim da classe LinkedInAnalyzer
