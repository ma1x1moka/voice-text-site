/* copy.js — кнопка «Копировать» у блоков с командами (страница «Установка»).
   Скрипт добавляет кнопку в каждый <pre>, по клику копирует команду в буфер обмена
   и на 2 секунды переключает кнопку в состояние «Скопировано» (класс .is-copied). */
(function () {
  var blocks = document.querySelectorAll('.doc-content pre');

  // запасной способ: выделить текст во временном поле и выполнить команду копирования
  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  blocks.forEach(function (pre) {
    var wrap = document.createElement('div');
    wrap.className = 'code-block';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-btn';
    button.textContent = 'Копировать';
    button.setAttribute('aria-label', 'Скопировать команду');
    wrap.appendChild(button);

    var timer;
    button.addEventListener('click', function () {
      copyText(pre.textContent.trim()).then(function () {
        button.classList.add('is-copied');
        button.textContent = '✓ Скопировано';
        clearTimeout(timer);
        timer = setTimeout(function () {
          button.classList.remove('is-copied');
          button.textContent = 'Копировать';
        }, 2000);
      });
    });
  });
})();
