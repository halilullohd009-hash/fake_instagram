document.addEventListener('DOMContentLoaded', function() {
    // Обработчик для кнопки Facebook
    const facebookBtn = document.querySelector('.facebook-login');
    facebookBtn.addEventListener('click', function() {
        alert('Переход на авторизацию через Facebook');
    });

    // Обработчик для кнопки регистрации
    const signupBtn = document.querySelector('.signup-btn');
    signupBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const inputs = document.querySelectorAll('input');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ed4956';
            } else {
                input.style.borderColor = '#262626';
            }
        });
        
        if (isValid) {
            alert('Форма отправлена успешно!');
        } else {
            alert('Пожалуйста, заполните все поля');
        }
    });
});