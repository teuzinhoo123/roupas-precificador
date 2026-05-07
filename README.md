# 🧵 Precificador de Roupas Sob Medida

Aplicação web de página única (SPA) para calcular o preço justo de peças de roupa sob medida — considerando materiais, mão de obra, custos fixos, margem de lucro e frete.

## ✨ Funcionalidades

- Cálculo automático em tempo real
- Breakdown completo de todos os custos
- Destaque visual para o lucro líquido
- Design responsivo (mobile + desktop)
- Sem dependências externas além do React

## 📐 Lógica de cálculo

| Variável | Fórmula |
|---|---|
| Custo de Materiais | (Preço tecido × Metros) + Aviamentos |
| Custo de Mão de Obra | Horas × Valor/hora |
| Custo de Produção | Materiais + Mão de Obra + Custos fixos |
| **Lucro Líquido** | Custo de Produção × (Margem / 100) |
| Preço de Venda | Custo de Produção + Lucro |
| **Total para o Cliente** | Preço de Venda + Frete |

## 🚀 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/roupas-precificador.git
cd roupas-precificador

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm start
```

A aplicação abrirá em [http://localhost:3000](http://localhost:3000).

## 📦 Como fazer o build para produção

```bash
npm run build
```

A pasta `build/` conterá os arquivos estáticos prontos para deploy.

## 🌐 Deploy no GitHub Pages

```bash
# Instale o pacote gh-pages
npm install --save-dev gh-pages

# Adicione ao package.json:
# "homepage": "https://seu-usuario.github.io/roupas-precificador",
# "predeploy": "npm run build",
# "deploy": "gh-pages -d build"

npm run deploy
```

## 🛠 Tecnologias

- [React 18](https://react.dev/)
- CSS puro com variáveis customizadas
- [DM Sans](https://fonts.google.com/specimen/DM+Sans) + [DM Mono](https://fonts.google.com/specimen/DM+Mono) (Google Fonts)

## 📁 Estrutura do projeto

```
roupas-precificador/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx        # Componente principal + lógica de cálculo
│   ├── App.css        # Estilos do app
│   ├── index.js       # Ponto de entrada
│   └── index.css      # Variáveis globais e reset
├── package.json
└── README.md
```

## 📄 Licença

MIT — use à vontade.
