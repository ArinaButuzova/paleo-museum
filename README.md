# Бутузова Арина Викторовна 3-МД-8 2026


Студент — Бутузова Арина Викторовна · Группа — 3-МД-8 · Год — 2026

Сайт палеонтологического музея имени Ю. А. Орлова: три страницы с информацией о музее, экспозиции, событиях и стоимости билетов. Визуальный стиль основан на кремовой палитре, тёмно-зелёных и оливковых акцентах, крупной типографике и иллюстрациях с динозаврами.

## Связаться с проектом

- [Опубликованный сайт на GitHub Pages]( https://www.figma.com/design/VDA5QiphURvVMz5v5hOjWz/dinozavr?node-id=0-1&t=lX9fO5olEZYdtHKw-1)
- [Макеты и прототипы в Figma]([https://www.figma.com/...](https://arinabutuzova.github.io/paleo-museum/)https://arinabutuzova.github.io/paleo-museum/)
- [Репозиторий на GitHub]([https://github.com/USERNAME/paleo-museum](https://github.com/ArinaButuzova/paleo-museum))

## Страницы и технологии

| Страница | HTML-файл | Продукт |
|---|---|---|
| Главная | [index.html](index.html) | Flexbox |
| Посетителям | [visitors.html](visitors.html) | CSS Grid |
| История музея | [event.html](event.html) | Bootstrap 5.3.8 |

## Интерактивность

На странице «История музея» реализован слайдер галереи на **Bootstrap Carousel**. Слайды переключаются стрелками и точками-индикаторами, работает автопрокрутка. Сценарий активируется атрибутами `data-bs-ride`, `data-bs-slide` и подключённым файлом `bootstrap.bundle.min.js`.

На всех страницах подключён собственный скрипт [`script.js`](script.js): он меняет курсор на лапку (`assets/paw.png`) для всей страницы и интерактивных элементов.

## Зависимости и источник

- [Bootstrap 5.3.8](https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/) используется на странице «История музея». Файлы библиотеки подключены из CDN, лицензия MIT.
- Шрифт **Montserrat Alternates** подключён через Google Fonts на всех страницах.
- Макеты, сетки и компоненты состояния собраны в проекте Figma по ссылке выше. Для фотографий в `assets/` отдельные первоисточники в проекте не указаны.

## Локальный просмотр

Загрузите ZIP-репозиторий через **Code → Download ZIP** или выполните `git clone https://github.com/USERNAME/paleo-museum.git`. Откройте `index.html` в браузере — сборка и установка зависимостей не нужны.

[Отчёт об ИИ](AI-REPORT.md)
