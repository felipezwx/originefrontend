# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

# Originie — Frontend

Projeto acadêmico de uma produtora audiovisual, desenvolvido com React,
TypeScript e Vite.

O site apresenta os serviços, permite cadastro e login de usuários,
edição de perfil e solicitação de orçamento. O painel administrativo
possui gerenciamento de serviços, clientes, orçamentos e projetos finalizados.

## Responsáveis

- Felipe: frontend.
- Lucas: backend.

## Requisitos

- Node.js e npm compatíveis com as dependências do projeto.
- Backend em execução e conectado ao MySQL.
- Arquivos de vídeo fornecidos separadamente.

Repositório do backend:
https://github.com/lucasriva1412-ui/originie-backend

## Executar o frontend

No terminal da pasta do frontend, instale as dependências:

```bash
npm ci
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra o endereço mostrado no terminal. Normalmente será:

```text
http://localhost:5173
```

O backend deve permitir esse endereço na configuração de CORS.
Caso o Vite utilize outra porta, ajuste essa configuração no backend.

## Comunicação com o backend

As funções de comunicação estão em `src/services/api.ts`.

Por padrão, o frontend utiliza:

```text
http://localhost:3000
```

Para utilizar outro endereço, configure localmente a variável
`VITE_API_URL`, por exemplo em um arquivo `.env.local` na raiz:

```dotenv
VITE_API_URL=http://localhost:3000
```

Informe o endereço base do backend, sem acrescentar `/api`,
pois as funções já incluem esse prefixo.

Reinicie o servidor do frontend após alterar a configuração.
Para produção, configure o endereço antes de gerar o build.

Variáveis com prefixo `VITE_` são disponibilizadas ao navegador.
Não coloque senhas, tokens ou outras credenciais nelas.

Para verificar a disponibilidade do backend local, abra:

```text
http://localhost:3000/api/health
```

## Vídeos fornecidos separadamente

Os vídeos não são versionados no Git devido ao tamanho dos arquivos.

Antes de executar o site com os vídeos, coloque os arquivos na pasta
`public/videos`, com estes nomes exatos:

```text
public/videos/
├── CLIP_MUSICAL.mp4
├── DOCUMENTARIO.mp4
├── HIGHLIGHTS.mp4
├── INAUGURACAO.mp4
├── REELS.mp4
├── RESUMO_EVENTO.mp4
├── SAME_DAY_EDIT.mp4
└── VT_COMERCIAL.mp4
```

Os caminhos cadastrados nos serviços devem corresponder aos arquivos.
Exemplo:

```text
videos/VT_COMERCIAL.mp4
```

Não inclua `public` no caminho cadastrado.

Para testar o acesso direto durante o desenvolvimento:

```text
http://localhost:5173/videos/VT_COMERCIAL.mp4
```

Ao publicar o site ou executá-lo em Docker, os vídeos também precisam
estar disponíveis no ambiente de entrega, pelo caminho `/videos/`.
Ter os arquivos apenas no computador do desenvolvedor não os disponibiliza
para outros ambientes.

## Principais páginas

| Endereço | Finalidade |
|---|---|
| `/` | Página inicial |
| `/servicos` | Catálogo público |
| `/cadastro` | Cadastro de usuário |
| `/login` | Login |
| `/minha-conta` | Perfil e saída da conta |
| `/orcamento` | Formulário de solicitação de orçamento |
| `/painel` | Dashboard administrativa |
| `/painel/servicos` | Gerenciamento de serviços |
| `/painel/clientes` | Gerenciamento de clientes |
| `/painel/orcamentos` | Gerenciamento de orçamentos |
| `/painel/projetos` | Gerenciamento de projetos finalizados |

O frontend exige login para Minha Conta e Orçamento.
O painel exige uma conta com tipo `admin`.

A autorização das requisições também deve ser garantida pelo backend.
Na versão integrada durante o desenvolvimento, a rota de solicitação
de orçamento é pública, embora o formulário do frontend exija login.

## Verificações e versão de produção

Verificar o código com ESLint:

```bash
npm run lint
```

Gerar a versão de produção:

```bash
npm run build
```

O resultado será criado na pasta `dist`. O Vite copia os arquivos de
`public`, incluindo os vídeos presentes, para essa versão.

Visualizar localmente o build:

```bash
npm run preview
```

O preview não substitui a configuração de hospedagem.
Em produção, o servidor deve encaminhar as rotas do React para
`index.html`, preservando as rotas da API e dos arquivos estáticos.

## Organização

- `src/pages`: páginas da aplicação.
- `src/components`: componentes reutilizáveis.
- `src/services`: comunicação com a API.
- `src/models`: modelos e validações de domínio.
- `src/errors`: exceções customizadas.
- `src/utils`: funções auxiliares.
- `src/styles`: estilos.
- `public`: imagens e outros arquivos públicos.

## Instruções para agentes de IA

O arquivo `AGENTS.md` define orientações de trabalho, limites de atuação
e regras para não ler ou expor arquivos sensíveis.

As três skills do projeto estão em `.agents/skills`:

- `revisar-frontend`: revisão de páginas, componentes e formulários.
- `conferir-integracao`: conferência do contrato entre frontend e backend.
- `revisar-entrega`: verificação da preparação da entrega.

Esses documentos orientam ferramentas de IA compatíveis.
Não substituem permissões técnicas de acesso aos arquivos.

Não compartilhe arquivos de configuração com credenciais, senhas
ou tokens no repositório.