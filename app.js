const apiKey="b95d2753b23538c8bfa0749852f3189d"
document.querySelectorAll(".sidebar li").forEach(li => {
  li.onclick = () => {
    document.getElementById("city").value = li.innerText;
  };
});


const getWeather = async()=>{
   const city=document.getElementById("city").value;
   console.log(city);


const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;


    let respone= await fetch(url);
    console.log(respone)
   let data = await respone.json();
 console.log(data)
 console.log(data.name)


 document.getElementById("result").innerText=`City: ${data.name}
Temperature: ${data.main.temp}°C
Condition: ${data.weather[0].description}`


   console.log(data.name)
   console.log(data.main.temp)
}