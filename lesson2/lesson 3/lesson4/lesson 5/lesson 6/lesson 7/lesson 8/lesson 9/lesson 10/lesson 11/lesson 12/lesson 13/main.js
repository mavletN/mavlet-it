// const root = document.getElementById("root");

// // создаём заголовок
// const h1 = document.createElement("h1");
// h1.textContent = 'Лучшие фильмы';
// h1.className = 'title';
// root.appendChild(h1);

// // создаём обёртку
// const wrapper = document.createElement("div");
// wrapper.className = 'wrapper';
// root.appendChild(wrapper);

// const movies = [
//     {
//         title: 'Убежище. Истории о выживании в Альпах',
//         img: 'https://static.hdrezka.ac/i/2023/4/5/kccad9cc3eab3kk34s20y.jpg',
//         description: '23 февраля 2019 года'
//     },
//     {
//         title:'Смотреть Жизнь человека. Последнее интервью',
//         img:'https://static.hdrezka.ac/i/2023/7/11/o3e842f44a207hw45l43i.jpg',
//         description:'5 января 2021 года'
//     },
//     {
//         title:'Побег из Шоушенка',
//         img:'https://static.hdrezka.ac/i/2021/3/6/o41759bd352dazn54q16d.jpeg',
//         description:'13 сентября 1994 года'
//     },
//     {
//         title:'Милен Фармер',
//         img:'https://static.hdrezka.ac/i/2016/5/1/ga4647f6ddfe4er23s20u.jpg',
//         description:'2009'
//     },
//     {
//         title:'Земля: Один потрясающий день',
//         img:'https://static.hdrezka.ac/i/2020/12/26/y44c53acf0713lw40d62r.jpg',
//         description:'11 августа 2017 года'
//     },
//     {
//         title:'Медведи Камчатки. Начало жизни',
//         img:'https://static.hdrezka.ac/i/2025/6/3/d7a31e1563a98lg77u45d.jpg',
//         description: '2 февраля 2018 года'
//     },
//     {
//         title:'Шестой концертный тур Милен Фармер',
//         img:'https://static.hdrezka.ac/i/2014/12/19/a633520dbca39ba78i50i.jpg',
//         description:'2013 год'
//     },
//     {
//         title:'Форрест Гамп',
//         img:'https://static.hdrezka.ac/i/2013/11/24/f8cfabd5b4fb8lh96z58u.jpg',
//         description:'23 июня 1994 года'
//     },
//     {
//         title:'Выбор щенка',
//         img:'https://static.hdrezka.ac/i/2022/12/10/n35705d5a1b2cbf16k49b.jpg',
//         description:'19 января 2018 года'
//     }
// ];

// // function createHTMLFragmentOne(objFilm) {
// //     return `
// //         <div class="card_title">
// //             <img class="img_film" src="${objFilm.img}" alt="${objFilm.title}">
// //             <h3 class="title_film">${objFilm.title}</h3>
// //             <p class="desk_film">${objFilm.description}</p>
// //         </div>
// //     `;
// // }

// // function renderOne(arrayFilms, htmlElement) {
// //     let html = '';
// //     arrayFilms.forEach((objFilm) => {
// //         html += createHTMLFragmentOne(objFilm);
// //     });
// //     htmlElement.innerHTML = html;
// // }

// // renderOne(movies, wrapper);


// function createHtmlFragmentsTwo(objFilm) {
//     const div = document.createElement('div');
//     const img = document.createElement('img');
//     const h3 = document.createElement('h3');
//     const p = document.createElement('p');

//     div.className =' card_film';
//     img.className ='title_film';
//     h3.className ='title_film';
//     p.className ='desc_film';

//     img.setAttribute('src', objFilm.img);
//     img.setAttribute('alt',objFilm.title);
//     h3.textContent = objFilm.title;
//     p.textContent = objFilm.description;

//     div.appendChild(img);
//     div.appendChild(h3);
//     div.appendChild(p);



//     return div;
// }

// function renderTwo(arrayFilms, htmlElement) {
//     arrayFilms.forEach((objFilm) => {
//         const card = createHtmlFragmentsTwo(objFilm);
//         htmlElement.appendChild(card);
//     });
// }

// renderTwo(movies, wrapper);    










// const title = document.createElement("h1");
// title.textContent = 'Список дел';
// document.body.appendChild(title);

// const input = document.createElement("input");
// input.placeholder = 'Введите задачу';
// document.body.appendChild(input);


// const addbutton =document.createElement("button");
// addbutton.textContent = 'Добавить';
// document.body.appendChild(addbutton);

