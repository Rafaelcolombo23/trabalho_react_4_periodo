# Adendo do Trabalho (Rotas: Home e Sobre)

Alterações realizadas:
- Criada página **Sobre** em `src/pages/Sobre/index.tsx` que recebe o parâmetro `id` pela rota `/sobre/:id` e exibe: `Sobre selecionado: {id}`.
- Ajustadas as rotas em `src/routes/index.tsx`:
    - `/` → Home
    - `/sobre/:id` → Sobre
- Atualizada a **Home** (`src/pages/Home/index.tsx`) para conter links práticos para as demais páginas, incluindo exemplos `/sobre/10` e `/sobre/15`.

## Como testar
1. Instale dependências (se necessário): `npm install`
2. Rode o projeto: `npm run dev`
3. Acesse no navegador:
   - `http://localhost:5173/` (Home)
   - `http://localhost:5173/sobre/10` (Sobre com id 10)
   - `http://localhost:5173/sobre/15` (Sobre com id 15)

> Observação: Este projeto já utiliza `react-router-dom`. Certifique-se de que a versão instalada é compatível com React 18/Vite.

## Exercícios na Home (useState e useEffect)
- Campo de texto e botão **Adicionar**: cada clique adiciona a tarefa ao array de estado e lista em `<li>`.
- Persistência com **localStorage**:
  - Ao carregar a página, recupera `tarefas_home` (se existir).
  - A cada alteração em `tarefas`, salva novamente em `localStorage`.
