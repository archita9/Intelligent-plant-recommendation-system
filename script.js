function recommendPlant() {
  let temp = document.getElementById("temp").value;
  let humidity = document.getElementById("humidity").value;
  let light = document.getElementById("light").value;

  if (temp === "" || humidity === "") {
    document.getElementById("result").innerHTML =
      "⚠ Please fill all fields";
    return;
  }

  let plant = "";
  let reason = "";

  if (light === "low" && humidity > 60) {
    plant = "Areca Palm";
    reason = "Grows well in low light and high humidity.";
  } 
  else if (light === "medium" && temp >= 25 && temp <= 30) {
    plant = "Snake Plant";
    reason = "Best for medium light and moderate temperature.";
  } 
  else if (light === "high" && humidity < 40) {
    plant = "Cactus";
    reason = "Needs bright light and low humidity.";
  } 
  else {
    plant = "Fern";
    reason = "Adaptable plant suitable for indoor conditions.";
  }

  document.getElementById("result").innerHTML =
    `<b>Recommended Plant:</b> ${plant}<br>
     <b>Reason:</b> ${reason}`;
}
