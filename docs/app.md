# Podcast Menager

### Descrição
Um app ao estilo netfilix, aonde possa centralizar diferentes episódio podcastas
separados por categoria.

### Domínio
Podcastas feitos em vídeo

### Features
- Listar os podcasts em sessões de categorias
    - [saúde, bodybuilder, mentalidade, humor]
- Filtrar episódios por nome de podcast

## Como

#### Feature:
- Listar os podcasts em sessões de categorias

### Como vou implementar:

GET:retorna lista de episódios 

Response:

```js
[
{
    podcasrName: "flow",
    episode: "CBUM - Flow #319",
    videoId: "pQSuQmUfS30",
    cover: "https://i.ytimg.com/vi/98AD0t6rpFM/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
    categories: ["saúde", "bodybuilder"]
}
{
    podcasrName: "flow",
    episode: "CBUM - Flow #319",
    cover: "https://i.ytimg.com/vi/98AD0t6rpFM/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=pQSuQmUfS30"
    categories: ["saúde", "bodybuilder"]
}
]

```