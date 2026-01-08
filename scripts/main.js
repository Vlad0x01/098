document.addEventListener('DOMContentLoaded', function() {
    // Відкриття модального вікна при кліку на "Увійти"
    document.querySelectorAll('.auth-btn[data-action="login"]').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            openLoginModal();
        });
    });
    
    // Функція відкриття модального вікна
    function openLoginModal() {
        const modalHTML = `
            <div class="modal-overlay" id="login-modal">
                <!-- Вставте весь HTML код модального вікна вище -->
            </div>
        `;
        
        document.getElementById('auth-modals').innerHTML = modalHTML;
        
        // Додаємо обробники подій
        setupLoginModalEvents();
    }
    
    // Налаштування подій для модального вікна
    function setupLoginModalEvents() {
        const modal = document.getElementById('login-modal');
        
        // Закриття модального вікна
        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        modal.addEventListener('click', function(e) {
            if (e.target === this) closeModal();
        });
        
        // Відправка форми
        modal.querySelector('.login-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            console.log('Вхід з:', { email, password });
            alert('Вхід успішний!');
            closeModal();
        });
        
        // Забули пароль
        modal.querySelector('.forgot-password').addEventListener('click', function(e) {
            e.preventDefault();
            alert('Функція скидання пароля в розробці');
        });
        
        // Соціальні кнопки
        modal.querySelector('.google-btn').addEventListener('click', function() {
            alert('Увійти з Google');
        });
        
        modal.querySelector('.facebook-btn').addEventListener('click', function() {
            alert('Увійти з Facebook');
        });
        
        // Перехід до реєстрації
        modal.querySelector('.switch-to-register').addEventListener('click', function(e) {
            e.preventDefault();
            closeModal();
            // Тут можна викликати функцію відкриття реєстрації
            alert('Перехід до реєстрації');
        });
    }
    
    // Функція закриття модального вікна
    function closeModal() {
        const modal = document.getElementById('login-modal');
        if (modal) {
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    }
    
    // Закриття по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
});