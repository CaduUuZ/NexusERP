import { expect, test } from 'vitest';
import { showReady } from '../src/js/views/status.js';

test('substitui o aviso de carregamento ao iniciar', () => {
  const status = { textContent: 'Carregando módulos…' };
  showReady(status);
  expect(status.textContent).toBe('Aplicação iniciada com sucesso.');
});
