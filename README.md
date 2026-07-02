# LinkedIn Analyzer — Análise de Redes com Grafos

Projeto final da disciplina de **Teoria dos Grafos**. Modela uma rede social profissional (estilo LinkedIn) como um **grafo não-direcionado e ponderado** e implementa um conjunto de análises e recomendações sobre ela.

Implementado em **TypeScript**.

---

## Modelagem

A rede é representada como um grafo onde:

- **Vértices** — os perfis das pessoas.
- **Arestas** — as conexões (amizade/trabalho) entre elas. Como o grafo é não-direcionado, se A está conectado a B, B também está conectado a A.
- **Pesos (afinidade)** — a "proximidade" de cada conexão. Peso baixo (ex: 1) indica muita afinidade; peso alto (ex: 5+) indica pouca afinidade.

---

## Estrutura do projeto

```
src/
├── Vertice.ts            # representa uma pessoa (nome + lista de vizinhos)
├── Aresta.ts             # representa uma conexão (dois vértices + afinidade)
├── Grafo.ts              # estrutura do grafo + algoritmos (BFS, Dijkstra)
├── LinkedInAnalyzer.ts   # as 5 análises (missões) sobre a rede
└── LinkedInApp.ts        # monta o cenário de teste e executa as análises
```

**Divisão de responsabilidades:** a `Grafo` guarda a estrutura de dados e os algoritmos de percurso/menor caminho; o `LinkedInAnalyzer` é o "cérebro" que usa o grafo para responder às análises.

---

## Funcionalidades

### 1. Construtor da análise
Recebe uma instância do grafo e a armazena para as demais análises.

### 2. Sugestão de conexões (amigos de 2º grau)
Sugere "amigos de amigos" que ainda não são contatos diretos, ordenados pela quantidade de amigos em comum (decrescente). Não sugere contatos diretos nem a própria pessoa.

### 3. Grau de separação
Descobre o menor número de passos entre duas pessoas usando **BFS** (busca em largura). Retorna o número de passos, ou `-1` se não houver caminho.

### 4. Rota de maior afinidade
Encontra a rota de **menor soma de pesos** (maior afinidade acumulada) entre duas pessoas usando o algoritmo de **Dijkstra**. Retorna a sequência de nomes do caminho e o custo total, ou custo `-1` e caminho vazio se forem inalcançáveis.

### 5. Mapeamento de grupos isolados
Identifica todos os **componentes conexos** da rede — grupos de pessoas conectadas entre si mas isoladas dos demais.

---

## Algoritmos utilizados

- **BFS (busca em largura):** usado no grau de separação (menor número de passos) e no mapeamento de grupos isolados. Explora o grafo em camadas, garantindo o caminho mais curto em número de conexões.
- **Dijkstra:** usado na rota de maior afinidade. Como o BFS ignora os pesos, o Dijkstra é necessário para encontrar a rota de menor custo ponderado, sempre expandindo o vértice de menor custo acumulado e relaxando os vizinhos.

---

## Como executar

Pré-requisitos: [Node.js](https://nodejs.org/) instalado.

```bash
# instalar as dependências
npm install

# rodar o cenário de teste
npx tsx src/LinkedInApp.ts
```

---

## Cenário de teste

O `LinkedInApp.ts` monta a seguinte rede:

- **Rede principal:** Ana, Bruno, Carlos, Daniela, Eduardo, Fernanda
- **Grupo isolado 1:** Gabriel e Hugo
- **Grupo isolado 2:** Igor e Juliana

Um exemplo que ilustra bem o Dijkstra: a rota de maior afinidade de **Ana** até **Fernanda** não é a mais curta em número de passos (Ana → Daniela → Fernanda, custo 8+5 = 13), e sim `Ana → Bruno → Eduardo → Fernanda`, com custo 1+1+1 = **3**.

---

## Autores

<!-- Preencha com os dados do grupo -->
- Nome completo — RGM
```
