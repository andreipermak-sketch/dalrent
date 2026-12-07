# HTML карточек

После изменения js/data-v5.js, js/pricing-v4.js или разметки карточки в js/app-v5.js выполните:

    node scripts/build-product-html.cjs
    node scripts/build-product-html.cjs --check

Включайте обновлённые HTML-файлы в тот же коммит, что и изменения каталога. Генератор использует действующую функцию renderProductPage из приложения; цены и характеристики не дублируются вручную.
