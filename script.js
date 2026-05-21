const $ = document.querySelector.bind(document);

const search = $(".weather_search");
const city = $(".weather_city");
const country = $(".weather_country");
const temp = $(".weather_temp-value");
const cloud = $(".weather_cloud");
const eyes = $(".eyes span");
const windy = $(".windy span");
const sunny = $(".sunny span");
const time = $(".weather_time");
const body = $("body");
const content = $(".weather_content");

async function changeWeather(valSearch) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${valSearch}&units=metric&appid=d78fd1588e1b7c0c2813576ba183a667`;
  const data = await fetch(apiUrl).then((res) => res.json());

  if (data.cod == "200") {
    content.classList.remove("hide");

    city.textContent = data.name + ","; 
    let tempC = Math.round(data.main.temp);
    temp.textContent = tempC;
    country.textContent = data.sys.country;
    windy.textContent = data.wind.speed + "m/s";
    sunny.textContent = data.main.humidity + "%";
    eyes.textContent = data.visibility + "m";
    time.textContent = new Date().toLocaleString("vi");

    if (tempC > 30) {
      body.setAttribute("class", "summer");
    }
    if (tempC < 30) {
      body.setAttribute("class", "autumn");
    }
    if (tempC < 23) {
      body.setAttribute("class", "spring");
    }
    if (tempC < 18) {
      body.setAttribute("class", "winter");
      console.log("winter");
    }
  } else {
    content.classList.add("hide");
  }
}

search.addEventListener("keypress", (e) => {
  if (e.key == "Enter") {
    let valSearch = e.target.value;
    changeWeather(valSearch);
  }
});
changeWeather("ha noi");
