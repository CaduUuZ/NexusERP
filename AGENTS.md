# Nexus ERP

- Use HTML semântico, CSS responsivo e JavaScript puro com ES Modules. Mantenha a interface e a documentação em português do Brasil.
- Reserve Node.js e Vite para desenvolvimento e testes. A aplicação roda no navegador, sem frameworks, backend ou banco externo.
- Em `src/js`, mantenha a inicialização em `app.js`, a navegação em `core`, as entidades em `models` e a manipulação do DOM em `views`.
- Isole regras e validações em `services` e acesso ao localStorage em `repositories`. Use `utils` para funções reutilizáveis.
- Cubra regras novas com Vitest em `tests`, incluindo cenários inválidos. Rode `npm run check` antes de concluir alterações.
- Explique decisões técnicas e resultados dos testes em linguagem acessível para quem está aprendendo.
