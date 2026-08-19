
const body = document.body;
const icon = document.getElementById("icon");
const box = document.getElementById("box");
const pannel = document.getElementById("pannel");
const city2 = document.getElementById("city");
const temp = document.getElementById("temp");
const status = document.getElementById("status");
document.addEventListener("DOMContentLoaded", anime)
document.addEventListener("DOMContentLoaded", () => {
    icon.textContent = "🔥"
})

function anime() {

    setTimeout(() => {
        body.style.backgroundColor = "green";
        icon.classList.add("opc");
        setTimeout(() => {
            icon.textContent = "🍃";
            icon.classList.remove("opc");
        }, 1500);
    }, 5000);
    setTimeout(() => {
        body.style.backgroundColor = "#5DADE2";

        icon.classList.add("opc");

        setTimeout(() => {
            icon.textContent = "❄️";
            icon.classList.remove("opc");
        }, 1500);
    }, 10000);
    setTimeout(() => {
        body.style.backgroundColor = "orangered";

        icon.classList.add("opc");


        setTimeout(() => {
            icon.textContent = "🔥";
            icon.classList.remove("opc");
        }, 1500);

    }, 15000);
}

const fun = setInterval(anime, 15000);


box.addEventListener("click", (event) => {
    clearInterval(fun);
    icon.style.transition = "opacity .2s linear"
    setTimeout(() => {
        icon.classList.add("opc");
        setTimeout(() => icon.style.display = "none", 200);
    }, 200);

    setTimeout(() => {
        box.style.width = "250px";
        box.style.borderRadius = "25px";

        setTimeout(() => {
            pannel.style.display = "inline-block";
            setTimeout(() => {
                pannel.style.setProperty("--placeholder-color", "grey");
                pannel.style.boxShadow = "0px 0px 15px black"
            }, 500);
        }, 1500);
    }, 500);


});

pannel.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
     
        let city = pannel.value.toLowerCase();
        fetch(`http://api.weatherapi.com/v1/current.json?key=YOUR_KEY_API&q=${city}`).then(Response => Response.json()).then(
            (data) => {
                setTimeout(() => {
                    body.style.transition = " background-color .5s linear"
                    if (data.current.temp_c <= 20) {
                        body.style.backgroundColor = "#5DADE2";
                    } else {
                        if (data.current.temp_c > 20 && data.current.temp_c < 30) {
                            body.style.backgroundColor = "green";
                        } else {
                            body.style.backgroundColor = "orangered";
                        }
                    }
                    city2.style.color = "transparent";
                    temp.style.color = "transparent";
                    status.style.color = "transparent";

                    setTimeout(()=>{
                         city2.textContent = data.location.name;
                    temp.textContent = data.current.temp_c + "°C";
                    status.textContent = data.current.condition.text;

                    city2.style.color = "black";
                    temp.style.color = "black";
                    status.style.color = "black";
                    }, 200) ; 
                   
                }, 500);

            }
        )
    
   
    }
})

