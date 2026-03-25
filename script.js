document.addEventListener("DOMContentLoaded", () => {

  const BASE_URL = "https://open.er-api.com/v6/latest";

  const dropdowns = document.querySelectorAll(".dropdown select");
  const btn = document.querySelector("form button");
  const fromCurr = document.querySelector(".from select");
  const toCurr = document.querySelector(".to select");
  const msg = document.querySelector(".msg");

  // Populate dropdowns
  for (let select of dropdowns) {
    for (let currCode in countryList) {
      let option = document.createElement("option");
      option.value = currCode;
      option.innerText = currCode;

      if (select.name === "from" && currCode === "USD") {
        option.selected = true;
      }
      if (select.name === "to" && currCode === "INR") {
        option.selected = true;
      }

      select.append(option);
    }

    select.addEventListener("change", (e) => {
      updateFlag(e.target);
    });
  }

  // Fetch & calculate exchange rate
  const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
      amtVal = 1;
      amount.value = "1";
    }

    const URL = `${BASE_URL}/${fromCurr.value}`;

    try {
      msg.innerText = "Getting exchange rate... ⏳";

      let response = await fetch(URL);
      let data = await response.json();

      let rate = data.rates[toCurr.value];

      if (!rate) {
        msg.innerText = "Currency not supported ❌";
        return;
      }

      let finalAmount = amtVal * rate;
      msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

    } catch (error) {
      msg.innerText = "Network error ❌";
      console.error(error);
    }
  };

  // Update flag image
  const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let img = element.parentElement.querySelector("img");

    if (img) {
      img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
    }
  };

  // Button click
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    updateExchangeRate();
  });

  // Initial load
  updateExchangeRate();
});
