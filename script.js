const openBtn = document.getElementById('open-dialog-btn');
const modal = document.getElementById('modal-container');
const closeBtn = document.getElementById('close-btn');
const mainContent = document.getElementById('main-content'); // Для Етапу 5
let previousFocusedElement;

// Етап 3 та 5: Відкриття та інертність
function showModal() {
    previousFocusedElement = document.activeElement; // Зберігаємо тригер
    
    modal.hidden = false;
    mainContent.inert = true; // Робимо фон неактивним для скрінрідерів (Етап 5)
    
    // Фокусуємо перший елемент (Етап 3)
    const firstInput = modal.querySelector('input');
    if (firstInput) {
        firstInput.focus();
    } else {
        modal.focus();
    }

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden'; // Блокуємо прокрутку фону
}

// Етап 3 та 5: Закриття
function hideModal() {
    modal.hidden = true;
    mainContent.inert = false; // Повертаємо доступність фону

    document.removeEventListener('keydown', handleKeyDown);
    document.body.style.overflow = ''; // Повертаємо прокрутку

    if (previousFocusedElement) {
        previousFocusedElement.focus(); // Реставрація фокуса (Етап 3)
    }
}

// Етап 4: Циклічна навігація (Focus Trap)
function handleKeyDown(e) {
    const isTabPressed = e.key === 'Tab';
    const isEscPressed = e.key === 'Escape';

    // Закриття на ESC
    if (isEscPressed) {
        hideModal();
        return;
    }

    if (!isTabPressed) return;

    // Отримуємо всі доступні елементи для фокусу
    const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) { // Shift + Tab
        if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
        }
    } else { // Tab
        if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
        }
    }
}

// Ініціалізація подій (замість onclick в HTML)
openBtn.addEventListener('click', showModal);
closeBtn.addEventListener('click', hideModal);

// Закриття кліком на фон (опціонально, але корисно для UX)
modal.addEventListener('click', (e) => {
    if (e.target === modal) hideModal();
});