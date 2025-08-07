// // || - Логическое ИЛИ
// let a = 0 || 'Привет';
// console.log('a =', a);

// // ||= - логическое присваивание ИЛИ
// let name = '';
// name ||= 'Гость';
// console.log('name =', name);

// // &&- логическое И
// let b = 1 && 'мир';
// console.log('b =', b);

// let role = 'Пользователь';
// role &&= 'Админ';
// console.log('role =', role);

// // ! - догическое НЕ
// let isOnline = false;
// let isOffline = !isOnline;
// console.log('isOnline=', isOnline);

// // ?? - нулевое слияние
// let userName = null;
// let displayName = userName ?? 'Аноним';
// console.log('displayName =', displayName);


// // ??=-нулевое  присваивание
// let city;
// city ??= 'Бишкек';
// console.log('city =', city);



// let i = 6
// while (i < 9) {
//     console.log("while:", i);
//     alert (i)
//     i++;
// }


// let j = 0;
 
// do {
//     console.log("do...while:", j);
//     j++;



// for (let c = 1; c += 100; ) {
//     console.log("cum:", c);
// }



// for (let k = 0; k < 11; k++) { 
//   console.log("for:", k);
// }


// let sum = 0;
// for(let n = 1; n <=100; n++) {
//     sum += n;
// }
// console.log(sum);

// for (let i = 1; i <= 50; i++) {
//     if (i % 2 === 0 ) {
//         console.log(i);
//     }
// }




// let input = prompt("Введите число:");
// let number = Number(input);

// if (!isNaN(number) && number >= 1) {
//     let i = 1;
//     do {
//         console.log(Квадрат );
//         i++;
//     } while (i <= number);
// } else {
//     console.log("Пожалуйста, введите корректное положительное число (1 или больше).");
// }


let input = prompt("Введите число:");
let number = Number(input);

if (!isNaN(number) && number >= 1) {
    let i = 1;
    do {
        console.log("Квадрат ${i} = ${i * i}");
        i++;
    } while (i <= number);
} else {
    console.log("Пожалуйста, введите корректное положительное число (1 или больше).");
}


let number1 = prompt("Введите число:")


number1 = Number(number);


if (!isNaN(number)) {
    console.log("Таблица умножения для ${number}:");
    for (let i = 1; i <= 10; i++) {
        console.log("${number} x ${i} = ${number * i}");
    }
} else {
    console.log("Пожалуйста, введите корректное число.");
}