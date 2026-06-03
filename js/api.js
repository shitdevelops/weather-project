export async function fetchWeather(city){
    const apikey = "bd5e378503939ddaee76f12ad7a97608";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}`;
    try{
        const response = await fetch(url);
        if (!response.ok) {
          if (response.status === 401) {
            console.error(
              "API Key Error: Your key is either invalid or still activating.",
            );
          }
          throw new Error(`Server returned status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
        return {
            city_name : data.name,
            country : data.sys.country,
            temp : Math.round(data.main.temp),
            condition : data.weather[0].main,
            humidity : data.main.humidity,
            windspeed : data.wind.speed
        }
    }
    catch(error){
        console.error("Api error",error.message);
        throw error;
    }
}