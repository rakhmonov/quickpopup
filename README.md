# QuickPopup

Простая и гибкая библиотека для модальных окон с поддержкой анимаций, управления фокусом, событий и кастомных опций.  
Легко интегрируется в проекты без зависимостей.

---

## 📦 Установка

Склонировать репозиторий:

```bash
git clone https://github.com/rakhmonov/quickpopup.git
```
---
## Подключение стили и скрипты:
```js
<link rel="stylesheet" href="dist/quickpopup.css">
<script src="dist/quickpopup.js"></script>
```
---

## ⚡ Быстрый старт
### Пример базовой разметки:

```html
<button data-modal="demoModal">Открыть окно</button>

<div id="demoModal" class="quickmodal modal">
  <div class="modal-content">
    <p>Привет! Это демо модальное окно</p>
  </div>
</div>
```
### Инициализация:
```js
const popup = QuickPopup.show('#demoModal', {
    onShow: modal => console.log(`${modal.id} открыт`),
    onClose: modal => console.log(`${modal.id} закрыт`)
});
```
## ⚙️ Опции

| Опция                 | Тип      | По умолчанию | Описание                                |
| --------------------- | -------- | ------------ | --------------------------------------- |
| `showEffect`          | `string` | `fadeIn`     | CSS-класс для анимации появления        |
| `closeEffect`         | `string` | `fadeOut`    | CSS-класс для анимации скрытия          |
| `onShow`              | `func`   | `null`       | Колбэк при открытии окна                |
| `onClose`             | `func`   | `null`       | Колбэк при закрытии окна                |
| `openTrigger`         | `string` | `data-modal` | Атрибут для открытия окна               |
| `closeTrigger`        | `string` | `data-close` | Атрибут для закрытия окна               |
| `openClass`           | `string` | `is-open`    | Класс, добавляемый при открытии         |
| `disableScroll`       | `bool`   | `true`       | Блокировать прокрутку при открытом окне |
| `disableFocus`        | `bool`   | `false`      | Управление focus trap внутри окна       |
| `awaitOpenAnimation`  | `bool`   | `false`      | Ждать окончания анимации открытия       |
| `awaitCloseAnimation` | `bool`   | `false`      | Ждать окончания анимации закрытия       |
| `debugMode`           | `bool`   | `false`      | Включить логирование                    |
| `showCloseButton`     | `bool`   | `true`       | Отображать кнопку закрытия              |

---

## 📦 API

> * `QuickPopup.show(selector, options)`  // создать или получить модалку
> * `QuickPopup.getInstance(selector)`    // вернуть экземпляр
> * `QuickPopup.destroy(selector)`        // уничтожить модалку
> * `QuickPopup.destroyAll()`             // уничтожить все

### Методы экземпляра:

> const modal = QuickPopup.show('#demoModal', { debugMode: true });
> * `modal.show();`     // открыть
> * `modal.close();`    // закрыть
> * `modal.refresh();`  // обновить (нужно если контент подгружен AJAX-ом)
> * `modal.destroy();`  // удалить полностью

## 🎯 События

QuickPopup поддерживает события:

* `onShow(modal)` — вызывается при открытии
* `onClose(modal)` — вызывается при закрытии

## 🎨 Анимации

Встроенные анимации:

* `fadeIn`
* `fadeOut`
* `scaleUp`
* `slideInUp`
* `slideInDown`

Можно подключать свои CSS-анимации через showEffect и closeEffect.

