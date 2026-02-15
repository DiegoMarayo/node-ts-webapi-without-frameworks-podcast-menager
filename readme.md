# 🎧 Podcast Manager API (Node.js + TypeScript)

Uma API REST desenvolvida **sem uso de frameworks** (Express, Fastify ou
NestJS), utilizando apenas o módulo nativo `http` do Node.js.

O objetivo do projeto é compreender profundamente como funciona o ciclo
de vida de uma requisição HTTP no backend e implementar manualmente os
principais comportamentos que frameworks abstraem.

> Projeto com foco educacional e arquitetural: entender primeiro o
> funcionamento interno do servidor HTTP antes de utilizar frameworks.

------------------------------------------------------------------------

## 🚀 Tecnologias utilizadas

-   Node.js (módulo nativo `http`)
-   TypeScript
-   Dotenv
-   Arquitetura em camadas
-   JSON como fonte de dados

------------------------------------------------------------------------

## 📂 Estrutura do projeto

    src/
    │
    ├── controllers/        # Lida diretamente com requisições HTTP
    ├── services/           # Regras de negócio
    ├── repositories/       # Acesso aos dados
    ├── models/             # Tipagens e DTOs
    ├── routes/             # Definição de rotas
    ├── utils/              # Status codes e utilidades HTTP
    │
    ├── app.ts              # Roteador manual da aplicação
    └── server.ts           # Inicialização do servidor

------------------------------------------------------------------------

## 🧠 Conceitos aplicados

Este projeto implementa manualmente funcionalidades normalmente
fornecidas por frameworks backend:

-   Roteamento HTTP
-   Parsing de Query Params
-   Status Codes corretos
-   Tratamento de erros (500)
-   Validação de requisição (400)
-   Resposta sem conteúdo (204)
-   Fallback de rota inexistente (404)
-   Separação em camadas (Controller → Service → Repository)
-   DTO (Transfer Model)
-   Leitura assíncrona de dados

------------------------------------------------------------------------

## 📡 Endpoints

### Listar todos os episódios

    GET /api/list

**Resposta (200):**

``` json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "categories": ["saúde", "bodybuilder"]
  }
]
```

------------------------------------------------------------------------

### Filtrar episódios por podcast

    GET /api/podcasts?p=flow

#### Exemplos

    /api/podcasts?p=flow
    /api/podcasts?p=venus

------------------------------------------------------------------------

## 📊 Códigos de resposta

  Código   Significado
  -------- ---------------------------------------------
  - 200      OK (dados retornados)
  - 204      No Content (nenhum resultado encontrado)
  - 400      Bad Request (parâmetro obrigatório ausente)
  - 404      Route Not Found
  - 500      Internal Server Error

------------------------------------------------------------------------

## ⚙️ Como executar o projeto

### 1) Clonar o repositório

``` bash
git clone https://github.com/DiegoMarayo/node-ts-webapi-without-frameworks-podcast-menager.git
```

### 2) Entrar na pasta

``` bash
cd node-ts-webapi-without-frameworks-podcast-menager
```

### 3) Instalar dependências

``` bash
npm install
```

### 4) Criar o arquivo `.env`

    PORT=3333

### 5) Rodar o projeto

``` bash
npm run start:dev
```

Servidor iniciará em:

    http://localhost:3333

------------------------------------------------------------------------

## 🧪 Testando a API

Você pode testar utilizando:

-   Thunder Client (VSCode)
-   Postman
-   Insomnia
-   Navegador

Exemplo:

    http://localhost:3333/api/podcasts?p=flow

------------------------------------------------------------------------

## 🎯 Objetivo educacional

O propósito principal deste projeto não foi apenas criar uma API, mas:

> Entender como frameworks backend funcionam internamente.

Após esse projeto, a utilização de frameworks como Fastify ou NestJS se
torna muito mais compreensível, pois os conceitos fundamentais já foram
implementados manualmente.

------------------------------------------------------------------------

## 📌 Próximos passos

-   Reescrever a API utilizando **Fastify**
-   Adicionar validação com schema
-   Implementar persistência com banco de dados
-   Containerização com Docker

------------------------------------------------------------------------

## 👨‍💻 Autor

**Diego Marayo**

Estudante de Engenharia de Software focado em desenvolvimento backend
com Node.js e TypeScript.
