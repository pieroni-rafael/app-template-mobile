# React App Template with AI Integration

🚀 **Boilerplate/Template para Aplicativo React com Integração de IA**

Um template moderno e completo para criar aplicativos SaaS com React, Firebase e integração de IA.

## 📋 O que este template inclui

### 🎯 Funcionalidades Base

- ✅ **Autenticação completa** (Login/Registro com Firebase Auth)
- ✅ **Interface responsiva** (Desktop + Mobile)
- ✅ **Sistema de navegação** com bottom navigation para mobile
- ✅ **Integração com AI SDK** para funcionalidades de IA
- ✅ **Sistema de notificações** com toast messages
- ✅ **PWA support** com service worker
- ✅ **Internacionalização** (i18next configurado)
- ✅ **Sistema de versioning** com update notifications

### 🛠️ Tecnologias Incluídas

- **React 18** + **Vite** - Framework e build tool
- **Tailwind CSS 4** - Estilização moderna
- **Firebase** - Autenticação e banco de dados
- **AI SDK** (@ai-sdk/react, @ai-sdk/openai) - Integração com IA
- **React Router** - Navegação entre páginas
- **Radix UI** - Componentes acessíveis
- **Lucide Icons** - Biblioteca de ícones
- **Zustand** - Gerenciamento de estado
- **i18next** - Internacionalização

## 🚀 Como usar este template

### 1. Configure o Nome do Projeto

**📝 Locais que precisam ser alterados:**

1. **`package.json`** - linha 2:

   ```json
   "name": "[SEU_NOME_DO_PROJETO]",
   ```

2. **`public/manifest.json`** - linhas 2-4:

   ```json
   "name": "[NOME_COMPLETO_DO_APP]",
   "short_name": "[NOME_CURTO]",
   "description": "[DESCRIÇÃO_DO_APP]",
   ```

3. **`index.html`** - linhas 12, 18, 23, 27, 31:
   ```html
   <meta name="description" content="[DESCRIÇÃO_DO_APP]" />
   <meta name="apple-mobile-web-app-title" content="[NOME_DO_APP]" />
   <meta property="og:title" content="[TÍTULO_OG]" />
   <meta property="og:description" content="[DESCRIÇÃO_OG]" />
   <title>[TÍTULO_DA_PÁGINA]</title>
   ```

### 2. Configure o Firebase

1. **Crie um projeto no [Firebase Console](https://console.firebase.google.com)**

2. **Ative os serviços necessários:**

   - Authentication (Email/Password)
   - Firestore Database
   - Cloud Messaging (opcional, para notificações)

3. **Crie um arquivo `.env` na raiz do projeto:**

   ```env
   VITE_FIREBASE_API_KEY=sua_api_key_aqui
   VITE_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=seu_projeto_id
   VITE_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=seu_sender_id
   VITE_FIREBASE_APP_ID=seu_app_id
   VITE_FIREBASE_VAPID_KEY=sua_vapid_key (opcional)
   ```

4. **Configure as regras do Firestore** (arquivo já incluído em `firestore.rules`):
   ```javascript
   // Regras básicas de segurança incluídas
   // Modifique conforme necessário para seu projeto
   ```

### 3. Configure a Integração com IA (Opcional)

1. **Para usar OpenAI:**

   ```env
   VITE_OPENAI_API_KEY=sua_openai_api_key
   ```

2. **Customize as funcionalidades de IA:**
   - Edite os componentes em `src/pages/` para suas necessidades
   - Modifique as chamadas de IA conforme seu caso de uso

### 4. Personalize as Páginas

**🔧 Páginas incluídas que devem ser customizadas:**

- **`src/pages/Login.jsx`** - Página de login (genérica)
- **`src/pages/Signup.jsx`** - Página de cadastro (genérica)
- **`src/pages/Settings.jsx`** - Configurações do usuário (genérica)
- **`src/pages/[SUAS_PÁGINAS].jsx`** - Substitua pelas páginas do seu app

**📝 Arquivos específicos para customizar:**

- **`src/components/BottomNavigation.jsx`** - Altere os itens de navegação
- **`src/App.jsx`** - Atualize as rotas conforme suas páginas

### 5. Instale e Execute

```bash
# Clone ou copie este template
# Navegue até o diretório do projeto

# Instale as dependências
npm install

# Execute em desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Componentes de UI base
│   └── ...             # Outros componentes
├── hooks/              # Custom hooks
├── lib/                # Configurações e utilitários
│   ├── auth.jsx        # Hook de autenticação
│   ├── firebase.js     # Configuração Firebase
│   └── utils.js        # Utilitários
├── pages/              # Páginas da aplicação
└── main.jsx           # Ponto de entrada
```

## 🎨 Customização de Tema

O template usa **Tailwind CSS 4** com suporte completo a dark mode.

- Cores personalizáveis via CSS variables
- Componentes responsivos por padrão
- Sistema de design consistente com Radix UI

## 📱 PWA e Mobile

- ✅ Manifest.json configurado
- ✅ Service Worker para caching
- ✅ Bottom Navigation para mobile
- ✅ Viewport otimizado para dispositivos móveis
- ✅ Suporte a gestos nativos

## 🔧 Scripts Disponíveis

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build para produção
npm run preview      # Preview da build
npm run lint         # Verificar código com ESLint
```

## 📝 Licença

Este template é livre para uso pessoal e comercial.

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se livre para:

1. Reportar bugs
2. Sugerir melhorias
3. Enviar pull requests

---

## 🚀 Próximos Passos

1. **Personalize o design** conforme sua marca
2. **Adicione suas funcionalidades específicas**
3. **Configure deployment** (Vercel, Netlify, Firebase Hosting)
4. **Teste em diferentes dispositivos**
5. **Configure analytics** e monitoring

**Desenvolvido com ❤️ para acelerar o desenvolvimento de apps React**

---

### 💡 Dicas Importantes

- **Sempre teste** em dispositivos móveis reais
- **Configure um domínio customizado** para produção
- **Implemente monitoramento** de erros (Sentry, etc.)
- **Otimize imagens** e recursos para melhor performance
- **Configure CI/CD** para deploy automático
