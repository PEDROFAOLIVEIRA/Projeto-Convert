# 💱 Convert - Conversor de Moedas

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-PEDROFAOLIVEIRA%2FProjeto--Convert-blue?logo=github)](https://github.com/PEDROFAOLIVEIRA/Projeto-Convert)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34C26?logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-brightgreen)](#)

Um conversor de moedas elegante e responsivo que permite converter valores de USD, EUR e GBP para reais brasileiros com taxas atualizadas em tempo real.

**[Acesse a aplicação →](https://pedrofaoliveira.github.io/Projeto-Convert/)**

</div>

---

## ✨ Funcionalidades

- 💰 **Conversão em Tempo Real** - Converta USD, EUR e GBP para reais instantaneamente
- 🔄 **Taxas Atualizadas** - Obtém taxas de câmbio via API gratuita
- 📱 **Responsivo** - Funciona perfeitamente em desktop, tablet e mobile
- 🎨 **Design Moderno** - Interface elegante com tema escuro
- ⚡ **Performance** - Sem dependências, puro HTML/CSS/JavaScript
- ✅ **Validação** - Valida entrada de usuário em tempo real
- 🌍 **Localização** - Números formatados no padrão brasileiro

---

## 🚀 Como Usar

### Online
Acesse diretamente: **[https://pedrofaoliveira.github.io/Projeto-Convert/](https://pedrofaoliveira.github.io/Projeto-Convert/)**

### Localmente

1. **Clone o repositório**
   ```bash
   git clone https://github.com/PEDROFAOLIVEIRA/Projeto-Convert.git
   cd Projeto-Convert
   ```

2. **Abra no navegador**
   ```bash
   # Windows
   start index.html
   
   # macOS
   open index.html
   
   # Linux
   xdg-open index.html
   ```

3. **Ou use um servidor local (opcional)**
   ```bash
   # Com Python 3
   python -m http.server 8000
   
   # Com Node.js
   npx http-server
   ```
   Acesse: `http://localhost:8000`

---

## 📋 Instruções de Uso

1. **Digite o valor** que deseja converter no campo "valor"
2. **Selecione a moeda** desejada (USD, EUR ou GBP)
3. **Veja o resultado** atualizado em tempo real
4. **Taxa de câmbio** é exibida automaticamente

---

## 🏗️ Estrutura do Projeto

```
Projeto-Convert/
├── index.html          # Página principal HTML
├── styles.css          # Estilização CSS
├── src/
│   └── script.js       # Lógica JavaScript
├── assets/
│   ├── images/         # Imagens (logo, background)
│   └── icons/          # Ícones e SVGs
├── docs/               # Documentação
├── .gitignore          # Arquivos ignorados pelo Git
├── README.md           # Este arquivo
├── LICENSE             # Licença MIT
├── CONTRIBUTING.md     # Guia de contribuição
└── CODE_OF_CONDUCT.md  # Código de conduta
```

---

## 🛠️ Tecnologias

- **HTML5** - Markup semântico
- **CSS3** - Estilização moderna com Flexbox
- **JavaScript (ES6+)** - Lógica de conversão e validação
- **API Exchange Rate** - Taxas de câmbio em tempo real

---

## 📡 API Utilizada

A aplicação usa a API gratuita [Exchange Rate API](https://www.exchangerate-api.com/) para obter taxas de câmbio atualizadas. Em caso de falha na conexão, utiliza taxas padrão.

**Endpoint:**
```
https://api.exchangerate-api.com/v4/latest/BRL
```

---

## 🎨 Design

O projeto apresenta:
- **Tema escuro** elegante com paleta de cores moderna
- **UI intuitiva** com validação em tempo real
- **Responsividade** completa para todos os dispositivos
- **Animações suaves** e transições fluidas

### Cores Principais
- Fundo: `#141534` (Azul escuro profundo)
- Texto: `#f1f2f6` (Branco suave)
- Accent: `#4a5dcd` (Azul vibrante)
- Border: `#2f3279` (Azul cinzento)

---

## 🤝 Como Contribuir

Apreciamos contribuições! Por favor, leia nosso [CONTRIBUTING.md](./CONTRIBUTING.md) para detalhes sobre nosso código de conduta e processo de submissão de pull requests.

**Passos rápidos:**
1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📝 Licença

Este projeto é licenciado sob a Licença MIT - veja o arquivo [LICENSE](./LICENSE) para detalhes.

---

## 🗣️ Código de Conduta

Este projeto adere a um [Código de Conduta](./CODE_OF_CONDUCT.md). Ao participar, você concorda em manter um ambiente respeitoso e inclusivo para todos.

---

## 🐛 Reportar Bugs

Encontrou um bug? Por favor, abra uma [issue no GitHub](https://github.com/PEDROFAOLIVEIRA/Projeto-Convert/issues) com:
- Descrição clara do problema
- Passos para reproduzir
- Comportamento esperado vs. observado
- Screenshots (se aplicável)
- Ambiente (navegador, SO)

---

## 💡 Sugestões e Roadmap

### Futuras Melhorias
- [ ] Adicionar mais moedas (JPY, CNY, INR, etc)
- [ ] Histórico de conversões
- [ ] Gráfico de evolução de taxa
- [ ] Modo claro (light mode)
- [ ] Temas personalizáveis
- [ ] PWA (Progressive Web App)
- [ ] Suporte offline com Service Worker
- [ ] Múltiplas moedas de origem

---

## 👨‍💻 Autor

**Pedro Faustino de Oliveira**
- GitHub: [@PEDROFAOLIVEIRA](https://github.com/PEDROFAOLIVEIRA)
- Email: Disponível no perfil do GitHub

---

## 📞 Suporte

- 📖 [Documentação](./docs/)
- 🐛 [Issues](https://github.com/PEDROFAOLIVEIRA/Projeto-Convert/issues)
- 💬 [Discussões](https://github.com/PEDROFAOLIVEIRA/Projeto-Convert/discussions)

---

<div align="center">

**[⬆ Voltar ao Topo](#-convert---conversor-de-moedas)**

Feito com ❤️ por [Pedro Faustino de Oliveira](https://github.com/PEDROFAOLIVEIRA)

</div>
