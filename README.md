# 🛍️ Ranek - Fetch API com React + TypeScript

Projeto desenvolvido com foco na introdução ao TypeScript aplicado ao React, consumindo uma API externa para listagem e detalhamento de produtos.

A aplicação simula uma pequena vitrine de produtos, permitindo navegar entre listagem e página de detalhe utilizando roteamento dinâmico.

---

## 🎯 Objetivo do Projeto

### Este projeto foi construído com o objetivo de praticar:

- Tipagem de estados com useState

- Tipagem de props

- Tipagem de parâmetros com useParams

- Modelagem de tipos baseados em resposta de API

- Controle de loading e error

- Consumo de API com fetch

- Roteamento com React Router


> É um projeto de caráter educacional, voltado para consolidação dos fundamentos do TypeScript no ecossistema React.

---

## Tecnologias Utilizadas

-  React 18

-  TypeScript

-  React Router DOM

-  Vite

-  ESLint

-  API Utilizada

  

> Os dados são consumidos da API pública da Ranek:

https://ranekapi.origamid.dev/json/api/produto


Produto individual:

https://ranekapi.origamid.dev/json/api/produto/:id

---

# Funcionalidades

- Listagem de produtos

- Navegação dinâmica via rota /produto/:id

- Página de detalhe do produto

- Atualização dinâmica do <title> e <meta description>

- Tratamento de loading e erro

- Tipagem completa dos dados retornados da API

---

## Conceitos de TypeScript Aplicados

1️) Tipagem de objetos da API
``` TypeScript
type Produto = {
  id: string;
  nome: string;
  preco: string;
  descricao: string;
  fotos: Foto[];
};
```

2️) Tipagem de estado assíncrono
``` TypeScript
const [produto, setProduto] = React.useState<Produto | null>(null);
```

3️) Tipagem de parâmetros de rota
``` TypeScript
const { id } = useParams<{ id: string }>();
``` 

4️) Narrowing de tipos
``` TypeScript
if (!produto) return null;
```

---

## Estrutura Simplificada
```
src/
 ├── Components/
 │    ├── Produtos.tsx
 │    ├── Produto.tsx
 │    ├── Header.tsx
 │    ├── Footer.tsx
 │    ├── Contato.tsx
 │    └── Head.tsx
 ├── App.tsx
 ├── main.tsx
```

---

# ▶ Como Rodar o Projeto
1) Clone o repositório
```
git clone https://github.com/seu-usuario/fetchapi.git
```

2️) Acesse a pasta do projeto
```
cd fetchapi
```

3️) Instale as dependências
```
npm install
```

4️) Rode o projeto em ambiente de desenvolvimento
```
npm run dev
```


> O Vite irá fornecer uma URL local, geralmente:
```
http://localhost:5173
```

> Scripts Disponíveis
```
npm run dev       # inicia servidor de desenvolvimento
npm run build     # build de produção
npm run preview   # preview do build
npm run lint      # executa eslint
```
