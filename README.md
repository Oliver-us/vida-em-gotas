# Vida em Gotas

**Uma conexão que pode salvar vidas.**

## Sobre o projeto

O Vida em Gotas é uma plataforma digital desenvolvida com o objetivo de incentivar a doação voluntária de sangue, aproximando potenciais doadores de campanhas, hemocentros e instituições de saúde.

A proposta é oferecer informações acessíveis sobre a doação de sangue, divulgar campanhas e facilitar o acesso a locais de coleta.

## Objetivo

Desenvolver uma solução digital que contribua para a conscientização sobre a importância da doação de sangue e facilite o acesso da população a informações e campanhas de doação.

## Funcionalidades previstas

- Apresentação institucional do projeto.
- Informações sobre como doar sangue.
- Conteúdos educativos sobre tipos sanguíneos.
- Consulta a hemocentros e locais de coleta.
- Divulgação de campanhas de doação.
- Cadastro e autenticação de usuários.
- Publicação de conteúdos informativos.
- Painel administrativo para gerenciamento de campanhas.
- Aplicativo Android para acesso às funcionalidades da plataforma.

## Tecnologias previstas

### Front-end
- HTML5
- CSS3
- JavaScript
- jQuery
- JSON
- Fetch API

### Back-end
- Python
- FastAPI
- API REST

### Banco de dados
- PostgreSQL

### Aplicativo mobile
- React Native
- Expo

### Ferramentas
- Visual Studio Code
- Git
- GitHub
- GitHub Actions

## Estrutura do projeto

vida-em-gotas/
├── assets/
│   ├── icons/
│   ├── images/
│   └── logo/
├── css/
├── data/
├── docs/
├── js/
├── pages/
├── index.html
├── README.md
└── .gitignore

## Desenvolvimento

O projeto será desenvolvido de forma incremental, integrando as atividades acadêmicas das disciplinas do curso de Desenvolvimento de Sistemas.

A implementação contemplará inicialmente a interface web e suas funcionalidades em JavaScript. Posteriormente, serão incorporados o back-end, a integração com o banco de dados e o aplicativo mobile.

## Considerações sobre saúde e privacidade

A plataforma tem finalidade informativa e de incentivo à doação voluntária.

A avaliação da aptidão para doação é responsabilidade dos profissionais e instituições de saúde habilitados. O sistema não realiza diagnósticos nem determina a elegibilidade de doadores.

Os dados pessoais eventualmente tratados deverão observar os princípios e requisitos da Lei Geral de Proteção de Dados (LGPD).

## Status

Em desenvolvimento.
## Blog de notícias (API simulada)

A página de Conteúdos mostra resumos de notícias e permite comentar em cada uma. Os dados ficam em uma API simulada, feita com json-server, na pasta `api-blog`. Ela é separada da API em Python da pasta `api`, usada no login e no cadastro.

### Como rodar a API do blog

É preciso ter o Node.js instalado. No terminal:

```
cd api-blog
npm install
npm start
```

A API fica em `http://localhost:3000`. Depois é só abrir `pages/conteudos.html` com o Live Server do VS Code.

### Rotas usadas

- `GET /posts`: lista as notícias
- `GET /posts/1`: mostra uma notícia
- `GET /comments?postId=1`: lista os comentários de uma notícia
- `POST /comments`: cria um comentário
