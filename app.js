import countryList from "./codes.js";
const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/usd/pkr.json";
const dropdowns = document.querySelectorAll(".dropdown select");
// console.log(dropdowns);




dropdowns.forEach((item) => {
    // console.log(item.name);
    for (let currCode in countryList) {
        // console.log(key, countryList[key]);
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
    console.log(element);
    let currCode = element.value;
    let countryCode = countryList[currCode]
    // console.log(countryCode);
    let img = element.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`
}

