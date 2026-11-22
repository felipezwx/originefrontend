---
name: conferir-integracao
description: Conferir chamadas da API do Originie quando houver erro de comunicação ou mudança no contrato do backend.
---

# Conferência da integração

- Siga as regras do AGENTS.md.
- Leia a função correspondente em src/services/api.ts e a página que a utiliza.
- Confira endereço, método HTTP, campos enviados e formato da resposta.
- Consulte o código da rota e do controlador quando estiver disponível.
- Não leia arquivos .env para descobrir a configuração.
- Reutilize a função requisicao para chamadas do frontend.
- Diferencie falta de conexão, falha de autenticação e erro de validação.
- Verifique a autorização no backend, além das restrições da interface.
- Confira se a identidade do usuário vem de uma fonte validada pelo servidor.
- Não remova validações ou autenticação para fazer uma chamada funcionar.
- Não envie pedidos de teste que gravem ou excluam dados sem autorização.
- Relate incompatibilidades e indique qual repositório precisa de ajuste.