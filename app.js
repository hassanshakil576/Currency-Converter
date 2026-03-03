import countryList from "./codes.js";
const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("#btn");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");


dropdowns.forEach((item) => {
    // console.log(item);
    for (let currCode in countryList) {
        // console.log(currCode, countryList[currCode]);
        let newoption = document.createElement("option");
        newoption.innerHTML = currCode;
        if (item.name === "from" && currCode === "USD") {
            newoption.selected = true;
        }
        if (item.name === "to" && currCode === "PKR") {
            newoption.selected = true;
        }
        item.append(newoption)
    }
    item.addEventListener("change", (e) => {
        updateFlag(e.target)
    })
})

const updateFlag = (element) => {
    // console.log(element.value);
    let currCode = element.value;
    let countryCode = countryList[currCode]
    // console.log(countryCode);
    let img = element.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`
}

btn.addEventListener("click", async (e) => {
    e.preventDefault();
    let amount = document.querySelector("#amount");
    let amtVal = amount.value;
    if (amtVal < 1 || amtVal === "") {
        amtVal = 1;
        amount.value = "1";
    }
    // console.log(amtVal);
    // console.log(fromCurr.value);
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let finalAmount = amtVal * rate;
    // console.log(finalAmount);
    // console.log(rate);
    msg.innerHTML = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`
})
