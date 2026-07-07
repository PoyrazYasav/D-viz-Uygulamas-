let exchangeRates = {};
const amount = document.getElementById("amount");

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");

const result = document.getElementById("result");
const rate = document.getElementById("rate");

const copyBtn = document.getElementById("copyBtn");
const themeBtn = document.getElementById("themeBtn");
const loading = document.getElementById("loading");



convertBtn.addEventListener("click",convertMoney);

function convertMoney(){

    const value = Number(amount.value);

    if(value <= 0){
        alert("Please enter a valid amount.");
        return;
    }

    loading.style.display = "block";
    convertBtn.classList.add("animate");

    setTimeout(() => {

        const from = fromCurrency.value;
        const to = toCurrency.value;

        const fromRate = exchangeRates[from];

        const toRate = exchangeRates[to];

        const exchangeRate = toRate / fromRate;

        const converted = (value * exchangeRate).toFixed(2);

        result.textContent = converted + " " + to;

        rate.textContent = `1 ${from} = ${exchangeRate} ${to}`;

        const now = new Date();
        document.getElementById("time").textContent =
        "Updated: " + now.toLocaleTimeString();

        convertBtn.classList.remove("animate");
        loading.style.display = "none";

    }, 800);

}
swapBtn.addEventListener("click",function(){

    const temp = fromCurrency.value;

    fromCurrency.value = toCurrency.value;

    toCurrency.value = temp;

    convertMoney();

});

themeBtn.addEventListener("click",function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.textContent="☀️ Light Mode";

    }

    else{

        themeBtn.textContent="🌙 Dark Mode";

    }

});

copyBtn.addEventListener("click",function(){

    navigator.clipboard.writeText(result.textContent);

    copyBtn.textContent="✅ Copied";

    setTimeout(function(){

        copyBtn.textContent="📋 Copy";

    },1500);

});

amount.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        convertMoney();

    }

});

async function getRates(){

    try{

        const response = await fetch("https://open.er-api.com/v6/latest/USD");

        const data = await response.json();

        exchangeRates = data.rates;

    }

    catch(error){

        alert("Exchange rates could not be loaded.");

    }

}

getRates();