

import { test, expect } from '@playwright/test';

test.describe('GastroCore Lab - Testes E2E', () => {

  test('QA-01 - Deve exibir a tela inicial do GastroCore', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    await expect(
      page.getByText('GastroCore', { exact: false }).first()
    ).toBeVisible();
  });

  test('QA-02 - Deve exibir os campos de login', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    await expect(page.getByText('E-mail Corporativo')).toBeVisible();
    await expect(page.getByText('Senha de Acesso')).toBeVisible();

    await expect(
      page.getByRole('button', { name: /Entrar no Sistema/i })
    ).toBeVisible();
  });

 




test('QA-03 - Deve exibir a página do Portal APONTI', async ({ page }) => {

  await page.goto('https://www.cesic.com.br/portal-aponti', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await expect(
    page.getByText('Portal APONTI — GastroCore ERP')
  ).toBeVisible();

  await expect(
    page.locator('#aponti-access-code')
  ).toBeVisible();

  await expect(
    page.getByRole('button', {
      name: 'Liberar Portal das Trilhas'
    })
  ).toBeVisible();

});


});
