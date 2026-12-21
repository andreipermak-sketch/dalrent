// Generate the initial product HTML with the SAME renderer used in the browser.
// Run from anywhere: node scripts/build-product-html.cjs
// Check for outdated pages: node scripts/build-product-html.cjs --check
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const base = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(base, file), 'utf8');
const app = read('js/app-v5.js');
const boot = /  fillContacts\(\);\s+saveCart\(\);\s+if \(isProductPage\) renderProductPage\(\); else update\(\);\s+bind\(\);/;
if (!boot.test(app)) throw Error('Application startup changed; update the build adapter.');
const renderer = app.replace(boot, '  renderProductPage();');
const context = { window: {}, URLSearchParams, localStorage: { getItem: () => null } };
vm.createContext(context);
vm.runInContext(read('js/pricing-v4.js'), context);
vm.runInContext(read('js/data-v5.js'), context);
let total = 0;
const stale = [];
const selected = process.argv.find(arg => arg.startsWith("--tool="))?.slice(7);
for (const tool of context.window.TOOLS.filter(t => t.page && t.slug && !t.offerOnly)) {
  if (selected && tool.id !== selected) continue;
  const file = tool.slug + '.html';
  if (!fs.existsSync(path.join(base, file))) throw Error('Missing product page: ' + file);
  const root = { dataset: { tool: tool.id }, innerHTML: '' };
  const meta = { content: '' };
  context.document = {
    querySelector: selector => {
      if (selector === '#productPage') return root;
      if (selector === 'meta[name="description"]') return meta;
      throw Error('Unexpected render dependency: ' + selector);
    }
  };
  context.window.location = { search: '', hash: '' };
  vm.runInContext(renderer, context);
  if (!root.innerHTML.includes('<h1>') || !root.innerHTML.includes('class="specs"')) throw Error('Incomplete render: ' + tool.id);
  const original = read(file);
  const start = original.indexOf('  <div id="productPage"');
  const end = original.indexOf('\n  <noscript>', start);
  if (start < 0 || end < 0) throw Error('Missing product boundaries: ' + file);
  const escapedDescription = meta.content.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  let updated = original.slice(0, start) + '  <div id="productPage" data-tool="' + tool.id + '">' + root.innerHTML.replace(/[ \t]+$/gm, "") + '</div>' + original.slice(end);
  updated = updated.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + escapedDescription + '">');
  updated = updated.replace('Для расчёта стоимости и просмотра характеристик включите JavaScript.', 'Фотографии, тарифы и характеристики доступны без JavaScript. Для онлайн-расчёта и списка аренды включите JavaScript или свяжитесь с менеджером: +7 924 242-52-02.');
  if (updated !== original) {
    stale.push(file);
    if (!process.argv.includes('--check')) fs.writeFileSync(path.join(base, file), updated);
  }
  total++;
}
if (process.argv.includes('--check') && stale.length) throw Error('Outdated product HTML: ' + stale.join(', '));
console.log(total + ' product pages ' + (process.argv.includes('--check') ? 'verified' : 'rendered') + '; updated: ' + stale.length);
