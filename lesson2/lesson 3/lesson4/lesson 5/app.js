// let sum = 0;
// let num = 1;

// while (true) {
//     sum += num;
//     if (num === 5) break;
//     num++;
// } 
// console.log(sum);

// for (let n = 0; n < 10; n++) {
//     if (n % 2 === 0) continue;
//     console.log("нечетное:", n);
// }


// let day = 8;


// switch (day) {
//     case 1:
//         console.log("Понедельник");
//         break;
//     case 2:
//         console.log("Вторник");
//         break;
//     case 3:
//         console.log("Среда");
//         break;
//     case 4:
//         console.log("Четверг");
//         break;
//     case 5:
//         console.log("Пятница");
//         break;
//     case 6:
//         console.log("Суббота");
//         break;  
//     case 7:
//         console.log("Воскресенье");
//         break; 
//     default:
//         console.log("Такого дня недели нет") 
//         break;
// }

// const prod = Number(prompt('Что вы хотите? Введите число от 1 до 6'));


// switch (prod) {
//     case 1:
//         console.log("fries");
//         break;
//     case 2:
//         console.log("Hot Dog");
//         break;
//     case 3:
//         console.log("Burger");
//         break;
//     case 4:
//         console.log("Chiken Burger");
//         break;
//     case 5:
//         console.log("Coffee");
//         break;
//     case 6:
//         console.log("tea");
//         break;
//     default:
//         console.log("Такого блюда нет");
//         break;
    
// }

// const month =Number(prompt('Выберите число от1 до 12'));

  
// switch (month) {
//     case 1:
//         console.log("Январь");
//         break;
//     case 2:
//         console.log("Февраль");
//         break;
//     case 3:
//         console.log("Март");
//         break;
//     case 4:
//         console.log("Апрель");
//         break;
//     case 5:
//         console.log("Май");
//         break;
//     case 6:
//         console.log("Июнь");
//         break;  
//     case 7:
//         console.log("Июль");
//         break; 
//     case 8:
//         console.log("Август"); 
//         break;
//     case 9:
//         console.log("Сентябрь");
//         break;
//     case 10:
//         console.log("Октябрь");
//         break; 
//     case 11:
//         console.log("Ноябрь"); 
//         break;
//     case 12:
//         console.log("Декабрь");
//         break;
//     default:
//         console.log("Такого месяца нет");
//         break;}



function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

const result = add(multiply(36325, 9824), 777);
console.log(result); 



function square(num) {
    return num * num;
}


function sum(a, b) {
    return a + b;
}


function subtractAndDivide(a, b, c) {
    return (a - b) / c;
}


function getDayOfWeek(number) {
    const days = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
    if (number >= 1 && number <= 7) {
        return days[number - 1];
    } else {
        return 'Некорректный номер дня';
    }
}


function isEven(num) {
    return num % 2 === 0;
}


function power(base, exponent) {
    return Math.pow(base, exponent);
}


function squareRoot(num) {
    return Math.sqrt(num);
}

console.log(square(5));            
console.log(sum(3, 7));            
console.log(subtractAndDivide(10, 2, 4)); 
console.log(getDayOfWeek(3));      
console.log(isEven(6));            
console.log(power(2, 3));          
console.log(squareRoot(16));       