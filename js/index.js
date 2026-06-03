import "../css/style.css";
import { fetchWeather } from "./api";
import { renderWeatherData,showErrorMessage } from "./dom";
import {updateTheme} from "./theme";
const searchbtn = document.getElementById("search-btn");
const cityinput = document.getElementById("city-input");
async function handlesearch(){
    const city = cityinput.value.trim();
    if(!city) return;
    try{
        const weather = await fetchWeather(city);
        renderWeatherData(weather);
        updateTheme(weather.condition);
    }
    catch(error){
        console.error("The API request failed because:", error);
        showErrorMessage();
    }
}
searchbtn.addEventListener('click',handlesearch);
cityinput.addEventListener('keypress',(e)=>{
    if(e.key == 'Enter'){
        handlesearch();
    }
});