# Backend Externo com Netlify Functions

Projeto de teste para integrar frontend com backend externo hospedado no Netlify.

## Estrutura do Projeto

```
texte bakend externo/
├── index.html              # Frontend com formulário
├── script.js               # JavaScript para comunicação com backend
├── package.json            # Dependências do projeto
├── netlify.toml            # Configuração do Netlify
└── netlify/
    └── functions/
        └── api.js          # Função serverless (backend)
```

## Como Funciona

1. **Frontend (index.html)**: Formulário que coleta dados do usuário
2. **script.js**: Envia dados para o backend via fetch API
3. **Backend (api.js)**: Função serverless que processa as requisições

## Passo a Passo para Deploy no Netlify

### Opção 1: Deploy via Git (Recomendado)

1. **Crie um repositório no GitHub** com este projeto
2. **Acesse [app.netlify.com](https://app.netlify.com)**
3. **Clique em "Add new site" → "Import an existing project"**
4. **Conecte seu GitHub** e selecione o repositório
5. **Configure as build settings** (Netlify detecta automaticamente)
6. **Clique em "Deploy site"**

### Opção 2: Deploy via Drag & Drop

1. **Instale o Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Navegue até a pasta do projeto**:
   ```bash
   cd "c:\Users\Atendimento\Documents\Notebook&Cia\texte bakend externo"
   ```

3. **Instale as dependências**:
   ```bash
   npm install
   ```

4. **Teste localmente**:
   ```bash
   npx netlify dev
   ```
   Acesse `http://localhost:8888` no navegador

5. **Fazer deploy**:
   ```bash
   npx netlify deploy
   ```
   Siga as instruções e escolha "Yes" para publicar

## Testar Localmente

1. **Instale dependências**:
   ```bash
   npm install
   ```

2. **Inicie o servidor local**:
   ```bash
   npx netlify dev
   ```

3. **Abra o navegador** em `http://localhost:8888`

4. **Abra o console** (F12) para ver os logs

5. **Preencha o formulário** e clique em "Enviar para Backend"

## URLs Após o Deploy

Após o deploy, o backend estará disponível em:
- `https://seu-site.netlify.app/.netlify/functions/api`

Se quiser usar em outro site (como WordPress), atualize a URL no `script.js`:
```javascript
const API_URL = 'https://seu-site.netlify.app/.netlify/functions/api';
```

## Funcionalidades do Backend

- **GET**: Teste de conexão - retorna mensagem de sucesso
- **POST**: Recebe dados JSON do formulário
- **CORS**: Configurado para aceitar requisições de qualquer origem
- **Logs**: Dados recebidos são logados no console do Netlify

## Próximos Passos (Opcional)

Para expandir o backend, você pode:
- Adicionar banco de dados (Supabase, MongoDB Atlas)
- Implementar envio de emails (SendGrid, Mailgun)
- Adicionar autenticação (JWT, OAuth)
- Conectar com outros serviços externos

## Suporte

Para ver os logs do backend:
1. Acesse [app.netlify.com](https://app.netlify.com)
2. Selecione seu site
3. Vá em "Functions" → "api"
4. Clique em "View logs"
