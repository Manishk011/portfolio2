function convertTemperature() {
  let temp = parseFloat(document.getElementById("temperature").value);
  let unit = document.getElementById("unit").value;
  let result = document.getElementById("result");

  if (isNaN(temp)) {
    result.innerHTML = "⚠ Please enter a valid number!";
    return;
  }

  if (unit === "C") {
    let f = (temp * 9/5) + 32;
    let k = temp + 273.15;
    result.innerHTML = `${f.toFixed(2)} °F <br> ${k.toFixed(2)} K`;

  } else if (unit === "F") {
    let c = (temp - 32) * 5/9;
    let k = c + 273.15;
    result.innerHTML = `${c.toFixed(2)} °C <br> ${k.toFixed(2)} K`;

  } else if (unit === "K") {
    let c = temp - 273.15;
    let f = (c * 9/5) + 32;
    result.innerHTML = `${c.toFixed(2)} °C <br> ${f.toFixed(2)} °F`;
  }
}
