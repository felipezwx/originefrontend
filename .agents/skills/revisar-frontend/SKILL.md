---
name: revisar-frontend
description: Revisar componentes, formulários e navegação do frontend Originie quando houver alterações nas páginas React.
---

# Revisão do frontend

- Siga as regras do AGENTS.md.
- Leia os componentes e estilos envolvidos na alteração.
- Confira se os hooks estão dentro de componentes ou hooks personalizados.
- Confira imports, fechamento de JSX e destinos dos links em src/App.tsx.
- Preserve rótulos dos campos, mensagens de erro e navegação por teclado.
- Confira carregamento, ausência de dados, falhas e bloqueio durante envio.
- Verifique se o formulário mantém os dados após erro e limpa apenas após sucesso.
- Preserve as validações centralizadas nos modelos e utilitários existentes.
- Execute TypeScript sem gerar arquivos:
  node node_modules/typescript/bin/tsc -p tsconfig.app.json --noEmit --incremental false
- Execute ESLint nos arquivos alterados.
- Apresente problemas com arquivo, trecho e correção sugerida.
- Separe verificação de código de testes realizados no navegador.