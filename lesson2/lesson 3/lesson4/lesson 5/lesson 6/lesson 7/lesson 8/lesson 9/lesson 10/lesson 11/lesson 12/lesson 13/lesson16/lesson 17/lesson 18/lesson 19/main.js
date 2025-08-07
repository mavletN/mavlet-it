let number = Math.floor(Math.random() * 100) + 1;

function random() {
    const inp = parseInt(document.getElementById('inp').value);
    const root = document.getElementById('root');

    root.innerHTML = '';

    if (inp === number) {
        let win = document.createElement('h1');
        win.textContent = 'Вы угадали!🎉🎉🎉';
        root.appendChild(win);
    } else if(inp < number) {
        let more = document.createElement('h1');
        more.textContent = 'Больше 📈'
        root.appendChild (more);
    } else if (inp > number) {
        let less = document.createElement('h1')
        less.textContent = 'Меньше 📉'
        root.appendChild (less); 
    }

    if (isNaN(inp)) {
    let err = document.createElement('h1');
    err.textContent = 'Пожалуйста, введите число!';
    root.appendChild(err);
    return;
}

if (inp < 1 || inp > 100) {
    let err = document.createElement('h1');
    err.textContent = 'Введите число от 1 до 100!';
    root.appendChild(err);
    return;
}

}