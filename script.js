const apiKey="0d6ab4b911084338aa291358252410";

const input = document.getElementById('input');
const button= document.getElementById('btn');
const wicon = document.getElementById('wicon');
const temp = document.querySelector('.temp');
const cityName = document.querySelector('.city');
const humid = document.querySelector('#humid');
const wind = document.querySelector('#wind');

async function getWeather(city){

     const url=`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

     try{
        const response = await fetch(url);
        const data = await response.json();

        if(data.error){
            alert("City not found");
            return;
        }
         wicon.src="https:"+
        data.current.condition.icon;
        cityName.textContent=data.location.name;
        temp.textContent=`${Math.round(data.current.temp_c)}°C `;
        humid.textContent=`${Math.round(data.current.humidity)}%`;
        wind.textContent=`${Math.round(data.current.wind_kph)}km/h`;
         document.querySelector('.weather-details').style.display="block";
    }

     catch(error){

        console.error("Error fetching weather : ", error);
        alert("Something went wrong. Please try again!");

     }
}


button.addEventListener('click',()=>{
    let city= input.value.trim();
    if(city){
        getWeather(city);
    }
    else{
        alert("Please enter a city name");
    }
});