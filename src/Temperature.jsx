import React from "react";

function Temperature({ value }) {
  let status = "";
  let colorClass = "";

  if (value > 30) {
    status = "Hot";
    colorClass = "bg-red-400 text-white";
  } else if (value < 15) {
    status = "Cold";
    colorClass = "bg-blue-400 text-white";
  } else {
    status = "Normal";
    colorClass = "bg-green-400 text-white";
  }

  return (
    <div className={`p-6 rounded-lg text-center font-bold text-xl ${colorClass}`}>
      Temperature: {value}°C - {status}
    </div>
  );
}

export default Temperature;
