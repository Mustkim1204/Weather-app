// http://api.weatherapi.com/v1/current.json?key=cf6cb8b29e8849d4ab3101538260406&q=Chandigarh&aqi=no


const temp = document.querySelector(".temprature p");
const region = document.querySelector(".time_location p:first-child");
const time = document.querySelector(".time_location p:last-child");
const condition_img = document.querySelector(".condition img");
const condition = document.querySelector(".condition p");
const searchField = document.querySelector(".search_area");
const form = document.querySelector("form");

form.addEventListener("submit", searchButton); 
        

let target = "Chandigarh";

const fetchresult = async (targetLocation) => {

    let url = `http://api.weatherapi.com/v1/current.json?key=cf6cb8b29e8849d4ab3101538260406&q=${targetLocation}&aqi=no`;

    const res = await fetch(url);
    const data = await res.json();

    console.log(data);

    temp.innerHTML = data.current.temp_c + "°C";
    region.innerHTML = data.location.name;
    condition_img.src = data.current.condition.icon;
    condition.innerHTML = data.current.condition.text;

    let daytime = data.location.localtime;
    let splitday = daytime.split(" ")[0];
    let splittime = daytime.split(" ")[1];

    let currentday = getDayName(new Date(splitday).getDay());

    time.innerHTML = splittime + " - " + currentday;
}

function searchButton(e) {
    e.preventDefault();

    target = searchField.value;

    fetchresult(target);

}
 
fetchresult(target);

const getDayName = (number) => {
    switch(number){
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
    }
}
