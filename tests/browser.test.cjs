const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { start } = require('../scripts/server.cjs');
let browser, server, url;
before(async () => {
  server = await start(0);
  url = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined, args: ['--no-sandbox'] });
});
after(async () => { await browser?.close(); server?.close(); });
async function pageTest(run) {
  const page = await browser.newPage();
  try { await page.goto(url); await run(page); } finally { await page.close(); }
}
async function add(page, name = 'Contato Teste') {
  await page.locator('#name').fill(name);
  await page.locator('#email').fill('teste@example.com');
  await page.locator('#phone').fill('11999999999');
  await page.locator('.adicionar').click();
}
test('cria um contato', () => pageTest(async page => {
  await add(page);
  assert.equal(await page.locator('.contato').count(), 1);
  assert.match(await page.locator('.contato').innerText(), /Contato Teste/);
}));
test('edita sem duplicar', () => pageTest(async page => {
  await add(page); await page.locator('.edit').click();
  await page.locator('#name').fill('Contato Alterado'); await page.locator('.alterar').click();
  assert.equal(await page.locator('.contato').count(), 1);
  assert.match(await page.locator('.contato').innerText(), /Contato Alterado/);
}));
test('exclui só o contato selecionado', () => pageTest(async page => {
  await add(page, 'Primeiro'); await add(page, 'Segundo');
  await page.locator('.delete').first().click();
  assert.equal(await page.locator('.contato').count(), 1);
  assert.match(await page.locator('.contato').innerText(), /Segundo/);
}));
test('rejeita formulário incompleto', () => pageTest(async page => {
  await page.locator('#name').fill('Incompleto'); await page.locator('.adicionar').click();
  assert.equal(await page.locator('.contato').count(), 0);
  assert.equal(await page.locator('#email').evaluate(input => input.checkValidity()), false);
}));
test('renderiza texto sem interpretar HTML', () => pageTest(async page => {
  await add(page, '<img src=x onerror=alert(1)>');
  assert.equal(await page.locator('.contato img').count(), 0);
  assert.match(await page.locator('.contato').innerText(), /<img/);
}));
