# Loja de Produtos - React Native (Expo)

Este projeto é uma aplicação de e-commerce desenvolvida com React Native e Expo, consumindo a API [Fake Store API](https://fakestoreapi.com/).

## 🚀 Passos para rodar o projeto

Para executar o projeto em seu ambiente local, siga as instruções abaixo:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/gabhmm/loja-produtos-react-native.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd loja-produtos-react-native
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o Expo:**
   ```bash
   npx expo start
   ```

5. **Acesse o App:**
   - Use o aplicativo **Expo Go** no seu celular (Android ou iOS) lendo o QR Code exibido no terminal.
   - Ou pressione `a` para abrir no emulador Android ou `i` para o simulador iOS.

---

## 🔑 Como verificar os usuários disponíveis para login

Conforme os requisitos técnicos, o login só é permitido para usuários existentes na base de dados da API. Para facilitar a correção e o teste:

1. Abra o **Terminal** onde o comando `npx expo start` está sendo executado.
2. Ao abrir a tela de Login no aplicativo, a lista de usuários válidos será impressa automaticamente no console do terminal.
3. Você verá uma lista no formato:
   - `User: [nome_do_usuario] | Password: [senha]`
4. Utilize qualquer um desses pares para realizar o acesso.

---

## 👥 Integrantes do Grupo

- **Gabriel Magalhães** - RA: 1137910

---

## 🛠️ Tecnologias Utilizadas

- **React Native / Expo**
- **JavaScript**
- **Axios** (Consumo de API)
- **React Navigation** (Navegação entre telas)
- **Hooks (useState, useEffect)** (Controle de estado e efeitos)
- **ActivityIndicator** (Feedback de carregamento)
