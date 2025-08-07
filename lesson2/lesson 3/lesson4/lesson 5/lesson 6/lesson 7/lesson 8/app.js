// // Array - Массивы
// // Array - это упорядоченная коллекция элементов,которые могут быть любого типа

// let fruits = ["Яблоко","Апельсин","Слива"];

// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[2]);

// fruits[2] = "Груша";
// console.log(fruits);

// fruits[3]= "Лимон";
// console.log(fruits);

// console.log(fruits.length);

// let moreFruits = ["Apple","Orange","Plum"];
// console.log(moreFruits.at(-1));

// let stack = ["Яблоко","Апельсин","Груша"];
// console.log(stack.pop());
// console.log(stack);

// stack.push("Манго");
// console.log(stack);

// // работа с началом массива
// let gueue = ["Апельсин","Груша"];
// console.log(gueue.shift());
// console.log(gueue);

// gueue.unshift("Яблоко");
// console.log(gueue);

// // перебор с помощью for
// let list = ["Яблоко","Апельсин","Груша"];
// for (let i = 0; i < list.length; i++) {
//     console.log(list[i]);
// }
// // перебор с помощью for..of
// for (let fruit of list) {
//     console.log(fruit);
// }
// // неправильный способ пребора - for..in
// for (let key in list) {
//       console.log(list[key]); 
// }

// let fruitS = ["Яблоко","Апельсин","Банан"];

// fruitS.push("Груша");
// fruitS.pop();
// fruitS.unshift("Клубника");
// fruitS.shift();
// // поиск элементов
// console.log(fruitS.includes("Банан"));
// console.log(fruitS.indexOf("Банан"));
// // перебор массива
// fruitS.forEach((fruitS, index) => {
//     console.log(index, fruitS);
// });


// let upperFruitS = fruitS.map(f => f.toUpperCase());
// console.log(upperFruitS);

// let filtered = fruitS.filter(f => f.length > 6);
// console.log(filtered);


// let numbers = [5, 3, 9, 1];
// numbers.sort((a, b) => a - b);
// console.log(numbers);
// // проверка усилий
// numbers.reverse();
// console.log(numbers);

// // суммирование значений 
// let sum = numbers.reduce((acc, val) => acc + val, 0);
// console.log(sum);


// let sliced = fruitS.slice(0, 2);
// console.log(sliced);

// let spliced = fruitS.splice(1, 1);
// console.log(spliced);

// let allFruitS = fruitS.concat(["Манго","Ананас"]);
// console.log(allFruitS);

// console.log(fruitS.join(" - "));




