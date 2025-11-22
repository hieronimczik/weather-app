const city = document.querySelector("#city");
const btn = document.querySelector("#sprawdz");
const wynik = document.querySelector("#wynik");
const container = document.querySelector("#wyniki");
const table = document.querySelector("table");


btn.addEventListener("click", async () => {
    const search = city.value.trim();
    if (!search) return; 
    const tb = document.querySelector("tbody");
    if (tb !== null) tb.remove();
    const temp_window = document.querySelector(".okienko_temp"); 
    if (!temp_window.classList.contains("hidden")) temp_window.classList.add("hidden");

    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${search}`);
        const data = await response.json();
        console.log(data.results);
        if (data.results.length > 1) {
            const wybor = document.querySelector(".wybor_miasta"); 
            wybor.classList.remove("hidden");
            const tbody = document.createElement("tbody"); 
            table.appendChild(tbody);

            data.results.forEach(element => {
                const tr = document.createElement("tr");
                const td1 = document.createElement("td");
                td1.innerText = element.name;
                const td2 = document.createElement("td");
                td2.innerText = element.admin2;
                const td3 = document.createElement("td");
                td3.innerText = element.admin1;
                tr.appendChild(td1);
                tr.appendChild(td2);
                tr.appendChild(td3);
                tr.addEventListener("click", async () => {
                    selectedCity(element.latitude, element.longitude, element.name);
                    wybor.classList.add("hidden"); 
                    table.classList.add("hidden");
                    tbody.remove();
                })
                tbody.appendChild(tr);
            });
            table.classList.remove("hidden");
        } else {
            const h3 = document.createElement("h3");
            const paragraf = document.createElement("p");
            h3.innerText = "Wyszukane miasto:";
            paragraf.innerText = data.results[0].name;
            container.appendChild(h3);
            container.appendChild(paragraf);
        }
    } catch (error) {
        console.error(error); 
    }
})

async function selectedCity(latitude, longitude, name) {
    try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`);
        const data = await response.json();
        //data.current.temperature_2m
        const title = document.querySelector(".title");
        const temp = document.querySelector(".temp");
        title.innerText = `Aktualna temperatura w ${name}`; 
        temp.innerText = `${data.current.temperature_2m}°C`;
        const temp_window = document.querySelector(".okienko_temp"); 
        temp_window.classList.remove("hidden");
    } catch (error) {
        console.log(error);
    }
}