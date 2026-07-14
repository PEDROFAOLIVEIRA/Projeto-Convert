# 🤝 Guia de Contribuição

Primeiro de tudo, obrigado por considerar contribuir para o Projeto Convert! É pessoas como você que tornam este projeto tão incrível.

## Como Contribuir

### 🐛 Reportando Bugs

Bugs são rastreados como [GitHub Issues](https://github.com/PEDROFAOLIVEIRA/Projeto-Convert/issues). Ao criar um relatório de bug, inclua:

- **Títle claro e descritivo**
- **Descrição exata do comportamento observado**
- **Comportamento esperado**
- **Passos para reproduzir**
- **Screenshots** (se aplicável)
- **Informações do seu ambiente:**
  - Navegador usado
  - Sistema Operacional
  - Versão do JavaScript (se relevante)

### 💡 Sugerindo Melhorias

Sugestões de melhorias são rastreadas como [GitHub Issues](https://github.com/PEDROFAOLIVEIRA/Projeto-Convert/issues). Ao sugerir uma melhoria:

- **Use um título claro e descritivo**
- **Forneça uma descrição detalhada da funcionalidade sugerida**
- **Liste exemplos de como seria utilizada**
- **Explique por que essa melhoria seria útil**

### 🔧 Pull Requests

- Preencha o template de PR quando aplicável
- Siga as convenções de estilo do projeto
- Inclua screenshots para mudanças visuais
- Referencie issues relacionadas
- Mantenha histórico de commits limpo

## Processo de Desenvolvimento

### Setup Inicial

1. **Fork do repositório**
   ```bash
   git clone https://github.com/YOUR-USERNAME/Projeto-Convert.git
   cd Projeto-Convert
   ```

2. **Criar uma branch**
   ```bash
   git checkout -b feature/sua-feature-descritiva
   ```

3. **Fazer suas mudanças**
   - Edite os arquivos necessários
   - Teste localmente
   - Mantenha o código limpo

4. **Commit**
   ```bash
   git commit -m 'Add: descrição clara da mudança'
   ```

5. **Push**
   ```bash
   git push origin feature/sua-feature-descritiva
   ```

6. **Abra um Pull Request**

### Convenções de Commit

Use mensagens de commit claras e descritivas:

- `Add:` para novas funcionalidades
- `Fix:` para correções de bugs
- `Update:` para melhorias
- `Docs:` para documentação
- `Style:` para formatação e estilo
- `Refactor:` para refatoração de código
- `Test:` para testes

Exemplo:
```bash
git commit -m 'Add: suporte para mais moedas'
git commit -m 'Fix: correção do cálculo de conversão'
git commit -m 'Docs: atualizar README com novos features'
```

## Padrões de Código

### JavaScript
- Use `const` por padrão, `let` quando necessário, evite `var`
- Variáveis em camelCase: `exchangeRates`, `convertCurrency`
- Funções descritivas: `convertCurrency()`, `fetchExchangeRates()`
- Adicione comentários para lógica complexa

### HTML
- Use tags semânticas: `<main>`, `<header>`, `<footer>`, `<nav>`
- Atributos em minúsculas
- Indentação consistente (2 espaços)

### CSS
- Classes em kebab-case: `.show-result`, `.currency-input`
- Organize propriedades: box-model, depois display, depois texto/cor
- Use variáveis CSS quando apropriado

### Comentários
```javascript
// Use comentários apenas quando a lógica não for óbvia
// ✓ Bom
const convertedAmount = amount * exchangeRates[currency]; // Multiplicar por taxa

// ✗ Evite
const x = a * b; // Cálculo
```

## Testes

Antes de submeter um PR:

1. **Teste localmente**
   - Abra em diferentes navegadores
   - Teste em mobile e desktop
   - Valide todos os inputs

2. **Verificações manuais**
   - [ ] Conversão funciona corretamente
   - [ ] Validação de entrada trabalha
   - [ ] Layout responsivo
   - [ ] Sem console errors
   - [ ] Performance aceitável

## Perguntas?

- 📧 Envie um email via GitHub
- 💬 Abra uma [discussion](https://github.com/PEDROFAOLIVEIRA/Projeto-Convert/discussions)
- 🐛 Crie uma [issue](https://github.com/PEDROFAOLIVEIRA/Projeto-Convert/issues)

## Reconhecimento

Todos os contribuidores serão reconhecidos no README e neste arquivo. Obrigado! 🙏

---

**Obrigado por contribuir para tornar o Projeto Convert melhor! 🎉**
