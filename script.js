document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Сайт загружен!');
    
    const demoBtn = document.getElementById('demoBtn');
    const message = document.getElementById('message');
    const copyBtn = document.getElementById('copyBtn');
    const siteUrl = document.getElementById('siteUrl');
    
    let clickCount = 0;
    
    // Демо-кнопка
    demoBtn.addEventListener('click', function() {
        clickCount++;
        const messages = [
            '🎯 Отлично!',
            '👍 Ещё раз!',
            '🚀 Продолжаем!',
            '🔥 Невероятно!',
            '🌟 Супер!'
        ];
        
        message.textContent = `${messages[clickCount % messages.length]} Нажато: ${clickCount} раз`;
        message.className = 'success';
        
        // Анимация
        demoBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            demoBtn.style.transform = '';
        }, 100);
    });
    
    // Кнопка копирования ссылки
    copyBtn.addEventListener('click', function() {
        // Покажем текущий URL страницы
        const currentUrl = window.location.href;
        siteUrl.textContent = currentUrl;
        
        // Пробуем скопировать в буфер обмена
        if (navigator.clipboard) {
            navigator.clipboard.writeText(currentUrl)
                .then(() => {
                    message.textContent = '✅ Ссылка скопирована в буфер обмена!';
                    message.className = 'success';
                })
                .catch(err => {
                    message.textContent = '❌ Не удалось скопировать ссылку';
                    message.className = 'error';
                    console.error('Ошибка копирования:', err);
                });
        } else {
            // Fallback для старых браузеров
            const textArea = document.createElement('textarea');
            textArea.value = currentUrl;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            message.textContent = '✅ Ссылка скопирована (старый метод)';
            message.className = 'success';
        }
        
        // Покажем реальный URL через 2 секунды
        setTimeout(() => {
            siteUrl.textContent = 'Ваш_сайт.vercel.app — появится после деплоя';
        }, 2000);
    });
    
    // Автоматически покажем текущий URL при загрузке
    siteUrl.textContent = window.location.href || 'Ваш_сайт.vercel.app';
    
    console.log('🚀 Сайт готов к деплою на Vercel!');
});