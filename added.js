const selectedArea = localStorage.getItem("selectedArea") || "Your area";
  const deliveryTime = localStorage.getItem("deliveryTime") || "";

    // Update the delivery info below the name
  document.getElementById("delivery-info").innerHTML = ` in ${deliveryTime} mins <br>To ${selectedArea}`;

   // show open/close message based on time
  const now = new Date();
  const hour = now.getHours();

  // make this global so data.js can use it
  var availability = hour < 21
    ? "Available till 9 PM"
    : "Shop Closed — Buy Fresh Tomorrow!";