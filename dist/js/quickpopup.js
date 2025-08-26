/*
Пример использования:
----------------------------------------------------------

<div class="quickmodal-modal" id="demoModal" aria-hidden="true">
    <div class="quickmodal-modal-content fadeUp">
        <button class="quickmodal-close-button" data-close>&times;</button>
        <h2>Заголовок модального окна</h2>
        <p>Это пример содержимого модалки с кастомными эффектами.</p>
    </div>
</div>

<button data-modal="demoModal">Открыть Modal</button>

<script>
const demoModal = QuickPopup.show('#demoModal', {
  showEffect: 'fadeUp',   // Эффект появления
  closeEffect: 'fadeIn',  // Эффект скрытия
  onShow: modal => console.info(`${modal.id} is shown`),  // Когда окно откроется
  onClose: modal => console.info(`${modal.id} is hidden`), // Когда окно закроется
  openTrigger: 'data-modal', // Атрибут для кнопки открытия
  closeTrigger: 'data-close', // Атрибут для кнопки закрытия
  openClass: 'is-open',   // Класс для открытия модалки
  disableScroll: true,    // Отключение прокрутки страницы
  disableFocus: false,    // Включение/выключение фокуса
  awaitOpenAnimation: false, // Ожидание анимации перед открытием
  awaitCloseAnimation: false,// Ожидание анимации перед закрытием
  debugMode: true,        // Режим отладки
  showCloseButton: true   // Включаем кнопку закрытия
});

// Управление через код
demoModal.show();  // Показать
demoModal.close(); // Закрыть

// Если контент загружается через AJAX:
setTimeout(() => {
  demoModal.refresh(); // Обновляем события
}, 1000);
</script>
----------------------------------------------------------
*/

(function () {
    class QuickPopup {
        constructor(targetModal, options = {}) {
            this.show = this.show.bind(this);
            this.close = this.close.bind(this);
            this.handleModalClick = this.handleModalClick.bind(this);
            this.handleOverlayClick = this.handleOverlayClick.bind(this);
            this.handleKeyDown = this.handleKeyDown.bind(this);
            this.refresh = this.refresh.bind(this);

            this.modalElement = typeof targetModal === 'string'
                ? document.querySelector(targetModal)
                : targetModal;

            if (!this.modalElement) {
                console.error(`Modal ${targetModal} not found!`);
                return;
            }

            this.options = {
                openTrigger: 'data-modal',
                closeTrigger: 'data-close',
                openClass: 'is-open',
                disableScroll: true,
                disableFocus: false,
                awaitOpenAnimation: false,
                awaitCloseAnimation: false,
                showEffect: 'fadeIn',
                closeEffect: 'fadeOut',
                showCloseButton: true,
                debugMode: false,
                onShow: null,
                onClose: null,
                ...options
            };

            this.overlay = null;
            this.closeButton = null;
            this.focusableEls = [];
            this.isOpen = false;

            if (this.options.debugMode) {
                console.log('QuickPopup initialized for:', this.modalElement);
            }

            this.refresh();
        }

        refresh() {
            // Открытие
            document.querySelectorAll(
                `[${this.options.openTrigger}="${this.modalElement.id}"]`
            ).forEach(btn =>
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (this.options.debugMode) console.log('Open trigger clicked:', btn);
                    this.show();
                })
            );

            // Закрытие
            this.modalElement.querySelectorAll(
                `[${this.options.closeTrigger}]`
            ).forEach(btn =>
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (this.options.debugMode) console.log('Close trigger clicked:', btn);
                    this.close();
                })
            );
        }

        show() {
            if (this.isOpen) return;
            this.isOpen = true;

            // создаём overlay
            if (!this.overlay) {
                this.overlay = document.createElement('div');
                this.overlay.classList.add('quickmodal-overlay');
                document.body.appendChild(this.overlay);
                this.overlay.addEventListener('click', this.handleOverlayClick);
            }

            this.modalElement.style.display = 'block';
            this.overlay.style.display = 'block';
            if (this.options.disableScroll) document.body.style.overflow = 'hidden';

            this.modalElement.addEventListener('click', this.handleModalClick);

            // кнопка закрытия
            if (this.options.showCloseButton && !this.closeButton) {
                this.closeButton = document.createElement('button');
                this.closeButton.classList.add('quickmodal-close');
                this.closeButton.setAttribute('aria-label', 'Закрыть');
                this.closeButton.innerHTML = '×';
                this.closeButton.addEventListener('click', this.close);
                const content = this.modalElement.querySelector('.quickmodal-modal-content') || this.modalElement;
                content.appendChild(this.closeButton);
            }

            this.modalElement.classList.add(this.options.openClass);
            if (this.options.showEffect) this.modalElement.classList.add(this.options.showEffect);
            if (this.options.showEffect) this.overlay.classList.add(this.options.showEffect);

            this.dispatchEvent('quickpopup:show');
            if (typeof this.options.onShow === 'function') {
                try { this.options.onShow(this.modalElement); } catch (err) { console.error(err); }
            }

            this.focusableEls = this.modalElement.querySelectorAll(
                'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
            );
            if (!this.options.disableFocus && this.focusableEls.length) {
                this.focusableEls[0].focus();
            }

            document.addEventListener('keydown', this.handleKeyDown);
        }

        close() {
            if (!this.isOpen) return;
            this.isOpen = false;

            if (this.options.disableScroll) document.body.style.overflow = '';
            this.modalElement.removeEventListener('click', this.handleModalClick);

            if (this.options.closeEffect) {
                this.modalElement.classList.remove(this.options.showEffect);
                this.modalElement.classList.add(this.options.closeEffect);
                if (this.overlay) {
                    this.overlay.classList.remove(this.options.showEffect);
                    this.overlay.classList.add(this.options.closeEffect);
                }
            }
            setTimeout(() => this.cleanup(), 300);
        }

        cleanup() {
            this.modalElement.classList.remove(
                this.options.openClass,
                this.options.showEffect,
                this.options.closeEffect
            );
            this.modalElement.style.display = 'none';

            if (this.overlay) {
                this.overlay.removeEventListener('click', this.handleOverlayClick);
                this.overlay.remove();
                this.overlay = null;
            }

            if (this.closeButton) {
                this.closeButton.removeEventListener('click', this.close);
                this.closeButton.remove();
                this.closeButton = null;
            }

            document.removeEventListener('keydown', this.handleKeyDown);

            this.dispatchEvent('quickpopup:close');
            if (typeof this.options.onClose === 'function') {
                try { this.options.onClose(this.modalElement); } catch (err) { console.error(err); }
            }
        }

        handleOverlayClick() {
            this.close();
        }

        handleModalClick(e) {
            if (!e.target.closest('.quickmodal-modal-content')) {
                this.close();
            }
        }

        handleKeyDown(e) {
            if (e.key === 'Escape') this.close();

            if (e.key === 'Tab' && this.focusableEls.length) {
                const first = this.focusableEls[0];
                const last = this.focusableEls[this.focusableEls.length - 1];
                if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                } else if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                }
            }
        }

        dispatchEvent(name) {
            this.modalElement.dispatchEvent(new CustomEvent(name, { detail: this }));
        }

        destroy() {
            this.close();
            this.modalElement.querySelectorAll(
                `[${this.options.closeTrigger}]`
            ).forEach(btn => btn.removeEventListener('click', this.close));
            document.removeEventListener('keydown', this.handleKeyDown);
        }
    }

    const instances = new Map();

    window.QuickPopup = {
        show: (targetModal, options = {}) => {
            if (instances.has(targetModal)) {
                return instances.get(targetModal);
            }
            const popup = new QuickPopup(targetModal, options);
            instances.set(targetModal, popup);
            return popup;
        },
        getInstance: id => instances.get(id),
        destroy: id => {
            const inst = instances.get(id);
            if (inst) {
                inst.destroy();
                instances.delete(id);
            }
        },
        destroyAll: () => {
            instances.forEach(inst => inst.destroy());
            instances.clear();
        }
    };
})();
