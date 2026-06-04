// http://api.weatherapi.com/v1/current.json?key=cf6cb8b29e8849d4ab3101538260406&q=Chandigarh&aqi=no

const fetchresult = async () => {

    let url = `http://api.weatherapi.com/v1/current.json?key=cf6cb8b29e8849d4ab3101538260406&q=Chandigarh&aqi=no`;

    const res = await fetch(url);
    const data = await res.json();

    console.log(data);
}

fetchresult();