# 1DB Site

Статичний сайт One Dollar Book, підготовлений для GitHub + Netlify.

## Що вже додано

- `sitemap.xml` з реальним доменом `https://1db.com.ua`
- `robots.txt` з посиланням на sitemap
- `_redirects` для Netlify, щоб `sitemap.xml` і `robots.txt` віддавалися як окремі файли
- `netlify.toml` з publish directory `.`
- canonical URL для головної сторінки і сторінки книги

## Як опублікувати через GitHub + Netlify

1. Створіть новий GitHub repository, наприклад `1db-site`.
2. Завантажте всі файли з цієї папки в корінь репозиторію.
3. У Netlify натисніть `Add new project` → `Import an existing project` → `GitHub`.
4. Виберіть репозиторій `1db-site`.
5. Налаштування збірки:
   - Build command: залишити порожнім
   - Publish directory: `.`
6. Натисніть `Deploy`.
7. Після успішного deploy перевірте:
   - `https://ваш-netlify-сайт.netlify.app/`
   - `https://ваш-netlify-сайт.netlify.app/sitemap.xml`
   - `https://ваш-netlify-сайт.netlify.app/robots.txt`
8. Після перевірки підключіть домен `1db.com.ua` у Netlify Domain management.
9. У Google Search Console додайте sitemap: `sitemap.xml`.

## Після додавання нових книг

Для кожної нової книги:
1. створіть окрему HTML-сторінку у папці `books/`;
2. додайте посилання на книгу в `index.html`;
3. додайте URL сторінки в `sitemap.xml`;
4. зробіть commit у GitHub;
5. дочекайтесь автоматичного deploy у Netlify.
