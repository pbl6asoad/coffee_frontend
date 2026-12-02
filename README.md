# krug-frontend

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

Use Node.js 24.12 or later within the Node.js 24 release line. If you use nvm,
run `nvm install` in the project directory.

```sh
npm ci
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

## Разделы приложения

- `/` — клиентский интерфейс
- `/cafe` — интерфейс кафе
- `/admin` — админка

Маршруты находятся в `src/app/router`, каркас общего стора сессии — в
`src/app/stores/session.ts`. Страницы разделов находятся в `src/modules`.
Авторизация и проверка прав пока не подключены. При развёртывании сервер должен
отдавать `index.html` для маршрутов приложения, чтобы работали прямые переходы
и обновление страницы. Подробнее: [архитектура frontend](docs/frontend-architecture.md).

## Офлайн-каркас API

Инструкции по запуску локального API, генерации типов и самостоятельному
подключению списка кофеен собраны в [плане 3](plan3.md).
