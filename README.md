# Nexus ERP

Projeto educacional de gestão empresarial em HTML, CSS e JavaScript puro. A Sprint 0 fornece uma página de inicialização e ferramentas de desenvolvimento.

## Executar localmente

Com Node.js 24 e npm instalados, execute na raiz do projeto

```sh
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite. A mensagem “Aplicação iniciada com sucesso.” confirma que o navegador executou os módulos. Para parar o servidor, pressione Ctrl+C.

## Verificar alterações

- `npm run check` executa ESLint, confere a formatação e roda os testes do Vitest. O GitHub Actions repete essa sequência em pushes e pull requests.
- `npm run format` aplica a formatação do Prettier.
- `npm test` executa apenas os testes.

## Organização

O navegador carrega `src/index.html` e inicia `src/js/app.js`. A pasta `views` reúne a interface. Nas próximas sprints, `services` concentrará as regras de negócio e `repositories` cuidará do localStorage. Essa divisão permite testar regras sem abrir o navegador.

O Vite serve a pasta `src` durante o desenvolvimento. Docker, Compose e Nginx ficam para a etapa de entrega.
