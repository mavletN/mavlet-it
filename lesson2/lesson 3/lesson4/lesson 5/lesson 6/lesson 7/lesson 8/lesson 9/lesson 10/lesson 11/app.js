// setTimeout позволяет вызвать функцию один раз 
// setInterval позволяет вызвать функцию регулярно


// однократная задержка с setTimeout
// setTimeout(function ()  {
//     console.log("2. Сообщение через две секунды (setTimeout)");
// } , 2000);


// let count = 0;
// const intervajId = setInterval(function () {
//     count++;
//     alert(`3. Интервал:прошло ${count} секунды`);

//     if (count === 5) {
//         clearInterval(intervajId);
//         console.log("4. Интервал остановлен после 5 секунд");
        
//     }
    
// }, 1000);


// function sayHi() {
//     alert('Hello!');
// }
 
// setTimeout(sayHi, 1000);


// setTimeout(() => {
//     console.log("Привет, прошло 3 секунды! ");
    
// }, 3000);


// const password ="2039";
// const symbols = "1234567890";
// let guess = "";

// let interval = setInterval(() => {
//     if(guess === password) {
//         console.log("Пароль найден:", guess);
//         clearInterval(interval);
//         return;
//     }

//     for (let i = 0; i < symbols.length; i++) {
//         if (symbols[i] === password[guess. length]) {
//             guess += symbols[i];
//             console.log("Текущая догадка:", guess);
//             break;
//         }
//     }
// }, 500);


// let = 4030;
// function password() {
//     const interval(Number(1234567890))
// }


//  let count = 0;
//  const intervajId = setInterval(function () {
//      count++;
//      alert(`3. Интервал:прошло ${count} секунды`);

//      if (count === 5) {
//          clearInterval(intervajId);
//          console.log("4. Интервал остановлен после 5 секунд");
const passward = 111;
let guess1 = 0;

function bruteForce() {
    console.log("Пароль пароль:", guess1);

    if (guess1 === password) {
        console.log("Пароль найден! ->" , guess1);
        return;
    }

    guess1++;
    setTimeout(bruteForce, 10);
}

bruteForce();