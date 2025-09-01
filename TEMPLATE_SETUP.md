# 🚀 TEMPLATE SETUP GUIDE

Este guia te ajudará a configurar este template rapidamente.

## ✅ CHECKLIST DE CONFIGURAÇÃO

### 1. 📝 Configuração Básica do Projeto

- [ ] **Copie `env.template` para `.env`** e configure suas variáveis:

  ```bash
  cp env.template .env
  ```

- [ ] **Altere o nome do projeto em `package.json`**:

  ```json
  "name": "[CHANGE_ME]_your-app-name"
  ```

- [ ] **Atualize `public/manifest.json`**:

  ```json
  "name": "[CHANGE_ME] Your App Full Name",
  "short_name": "[CHANGE_ME] Short Name",
  "description": "[CHANGE_ME] Your app description"
  ```

- [ ] **Atualize `index.html`** (busque por `[CHANGE_ME]` e substitua):
  - Meta description
  - App title
  - Open Graph tags

### 2. 🔥 Configuração do Firebase

- [ ] **Crie um projeto no [Firebase Console](https://console.firebase.google.com)**
- [ ] **Ative Authentication** (Email/Password)
- [ ] **Ative Firestore Database**
- [ ] **Configure as regras de segurança** (arquivo `firestore.rules` já incluído)
- [ ] **Obtenha as credenciais** e configure no arquivo `.env`
- [ ] **Configure Cloud Messaging** (opcional, para notificações push)

### 3. 📱 Personalização da Interface

- [ ] **Atualize `src/components/BottomNavigation.jsx`**:

  - Substitua os itens de navegação pelos da sua aplicação
  - Atualize labels e ícones

- [ ] **Modifique `src/App.jsx`**:
  - Atualize as rotas conforme suas páginas
  - Adicione/remova páginas conforme necessário

### 4. 🎨 Páginas do Template (MODIFICAR/SUBSTITUIR)

**📂 Páginas que devem ser customizadas:**

- [ ] **`src/pages/Login.jsx`** - ✅ Página genérica (pronta para uso)
- [ ] **`src/pages/Signup.jsx`** - ✅ Página genérica (pronta para uso)
- [ ] **`src/pages/Settings.jsx`** - ✅ Página genérica (pronta para uso)

**⚠️ Páginas específicas que devem ser SUBSTITUÍDAS:**

- [ ] **`src/pages/Write.jsx`** - **REMOVER/SUBSTITUIR** (específica para app de escrita)
- [ ] **`src/pages/Analysis.jsx`** - **REMOVER/SUBSTITUIR** (específica para análise de texto)
- [ ] **`src/pages/Calendar.jsx`** - **REMOVER/SUBSTITUIR** (específica para calendário de escrita)

### 5. 🔧 Próximos Passos

- [ ] **Instalar dependências**: `npm install`
- [ ] **Testar em desenvolvimento**: `npm run dev`
- [ ] **Configurar deploy** (Vercel, Netlify, Firebase Hosting)
- [ ] **Testar em dispositivos móveis**
- [ ] **Configurar analytics** (opcional)

---

## 🎯 EXEMPLO DE SUBSTITUIÇÃO DE PÁGINAS

### Como substituir as páginas específicas por suas próprias:

1. **Delete ou renomeie** as páginas específicas:

   ```bash
   # Exemplo: renomear para backup
   mv src/pages/Write.jsx src/pages/Write.jsx.backup
   mv src/pages/Analysis.jsx src/pages/Analysis.jsx.backup
   mv src/pages/Calendar.jsx src/pages/Calendar.jsx.backup
   ```

2. **Crie suas próprias páginas**:

   ```jsx
   // src/pages/Dashboard.jsx (exemplo)
   import React from "react";

   const Dashboard = () => {
     return (
       <div className="p-4">
         <h1>Meu Dashboard</h1>
         <p>Conteúdo da minha aplicação aqui!</p>
       </div>
     );
   };

   export default Dashboard;
   ```

3. **Atualize `src/App.jsx`**:

   ```jsx
   // Substitua as importações
   import Dashboard from "@/pages/Dashboard";
   import MyPage from "@/pages/MyPage";

   // Atualize as rotas
   <Route path="/dashboard" element={<Dashboard />} />
   <Route path="/mypage" element={<MyPage />} />
   ```

4. **Atualize `src/components/BottomNavigation.jsx`**:
   ```jsx
   const navItems = [
     {
       label: "Dashboard",
       icon: Home,
       path: "/dashboard",
       active: path === "/dashboard",
     },
     // ... seus outros itens
   ];
   ```

---

## 🆘 PROBLEMAS COMUNS

### Firebase não conecta

- ✅ Verifique se todas as variáveis do `.env` estão corretas
- ✅ Certifique-se que o projeto Firebase está ativo
- ✅ Verifique se Authentication e Firestore estão habilitados

### App não carrega no mobile

- ✅ Teste com `npm run build && npm run preview`
- ✅ Verifique se o viewport está correto no `index.html`
- ✅ Teste em um dispositivo real ou DevTools

### Erros de build

- ✅ Execute `npm run lint` para verificar problemas de código
- ✅ Certifique-se que todas as dependências estão instaladas
- ✅ Verifique se não há imports quebrados após remover páginas

---

**✨ Pronto! Seu template está configurado e pronto para desenvolvimento!**
