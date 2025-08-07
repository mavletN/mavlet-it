const div = document.querySelector('.render_cat');
const button = document.querySelector('.get_cat');
// const divTen = document.querySelector('.render_10_cat');
// const buttonTen = document.querySelector('.get_10_cat');
const divDog = document.querySelector('render_dog');
const buttonDog = document.querySelector('get_dog');


const getCat = () => {
    fetch('https://dog.ceo/api/breeds/image/random')
        .then(response => response.json())
        .then(data => { 
            console.log(data);
            render(data);
        });
        
}


// const getTenCat = () => {
//     fetch('https://api.thecatapi.com/v1/images/search?limit=10')
//         .then(response => response.json())
//         .then(data => {
//             console.log(data);
//             renderCats(data);
//         });
        
// }; 

const getDog = () => {
    fetch('https://dog.ceo/api/breeds/image/random')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            renderDog(data);
        });
        
}; 



const render= (cats) =>{
    div.innerHTML ="";
    cats.forEach((el) => {
        const img = document.createElement("img");
        img.src = el.url;
        img.style.width ="200px";
        img.style.height ="200px";
        img.style.marginTop = "20px";
        div.append(img);

    });
}

// const renderCats = (cats) =>{
//     div.innerHTML ="";
//     cats.forEach((el) => {
//         const img = document.createElement("img");
//         img.src = el.url;
//         img.style.width ="200px";
//         img.style.height ="200px";
//         img.style.marginTop = "20px";
//         divTen.append(img);

//     });
// };

const renderDog = (dogs) =>{
    div.innerHTML ="";
    dogs.forEach((el) => {
        const img = document.createElement("img");
        img.src = el.url;
        img.style.width ="200px";
        img.style.height ="200px";
        img.style.marginTop = "20px";
        divDog.append(img);

    });
};

button.addEventListener('click', getCat);
// buttonTen.addEventListener('click', getTenCat);
buttonDog.addEventListener('click', getDog);


