// const select = document.querySelector(".select_country")
// const div = document.querySelector(".render_country")
// let countries = []


// const getWeather = (capital) => {
//     axios.get(`https://api.weatherapi.com/v1/current.json?key=22e2c1dccf5e4d4c80784500251007&q=${capital}`)
//     .then((response) => {
//         console.log(response.data);
//         renderWeatherCapital(response.data)
//     })
// }

// const getCountry = () => {
//     axios.get("https://restcountries.com/v3.1/region/asia")
//     .then((response) => {
//         console.log(response.data);
//         countries = response.data
//         renderOptionCountry(response.data)
//     })
// }
// getCountry()

// const renderWeatherCapital = (weather) => {
//     const p = document.createElement("p")
//     p.innerText = `Температура: ${weather.current.temp_c} 🌡`
//     div.append(p)
//     const feels = document.createElement("p")
//     feels.innerText = `Ощущается как: ${weather.current.feelslike_c} 🌡`
//     div.append(feels)
//     const img = document.createElement("img")
//     img.src = `https:${weather.current.condition.icon}`
//     div.append(img)
//     const status = document.createElement("p")
//     status.innerText =` Статус: ${weather.current.condition.text} 🌡`
//     div.append(status)
// }

// const renderOptionCountry = (country) => {
//     country.forEach((el) => {
//         const option = document.createElement("option")
//         option.innerText = `${el.name.common}`
//         option.value =` ${el.cca3}`
//         select.append(option)
//     })  
// }

// const renderSelectCountryInfo = (country) => {
//     div.innerHTML = ""
//     const img = document.createElement("img")
//     img.src = `${country.flags.png}`
//     img.width = 300
//     div.append(img)
//     const h2 = document.createElement("h2")
//     h2.innerText = `${country.translations.rus.common}`
//     h2.style.color = "white"
//     div.append(h2)
//     const langArray = Object.values(country.languages)
//     const lang = document.createElement("p")
//     lang.innerText = `Язык: ${langArray[0]}`
//     lang.style.color = "white"
//     div.append(lang)
//     const capital = document.createElement("p")
//     capital.innerText =` ${country.capital[0]}`
//     getWeather(country.capital[0])
//     div.append(capital)
//     const currens = Object.values(country.currencies)
//     const curr = document.createElement("p")
//     curr.innerText = `Валюта: ${currens[0].symbol} ${currens[0].name}  `
//     div.append(curr)
// }

// select.addEventListener("change", (event) => {
//     const id = event.target.value
//     const selectCountry = countries.find((el) => {
//         if (id === el.cca3) {
//             return el
//         }
//     })
//     renderSelectCountryInfo(selectCountry)
// })