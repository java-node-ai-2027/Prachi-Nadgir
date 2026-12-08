// Online JavaScript compiler (editor)
// Write and run JavaScript online using this JS editor.
const output = document.getElementById("output")
let watchId = null;
const geolocation = navigator.geolocation;
function getCurrentLoc(){
  if(!geolocation){
    output.textContent="Geolocation is supported by your browser"
  }
  output.textContent = "fetching location..."
geolocation.getCurrentPosition(showLocation,errorHandler,{enableHighAccuracy : true, timeout: 5000, maximumAge : 0})}
function continuousTracking(){
  if(!geolocation){
   output.textContent="Geolocation is supported by your browser"
    return ;
  }
  watchId !== null; return;
watchId = geolocation.watchPosition(showLocation,errorHandler,{enableHighAccuracy :   true, timeout: 5000, maximumAge : 0})}
function stopTracking(){
  if(watchId === null){
     output.innerHTML+="<p><strong>First Start The Location Tracking</strong></p>"
    return;
  }
  if(watchId !== null){
    geolocation.clearWatch(watchId);
  }
    if(watchId = null)
    output.innerHTML+="<p><strong>Tracking stopped.</strong></p>"
}
function showLocation(position){
  const {latitude,longitude,accuracy}=position.coords
  const timestamp = new Date(position.timestamp).toLocaleTimeString();

 output.innerHTML = `
  <p><strong>Latitude:</strong> ${latitude}</p>
  <p><strong>Longitude:</strong> ${longitude}</p>
  <p><strong>Accuracy:</strong> ~${Math.round(accuracy)} meters</p>
  <p><strong>Last Updated:</strong> ${timestamp}</p>
`;
document.querySelector("a").href = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
}
function errorHandler(error){
  const messages={
       1: "Permission denied. Please allow location access in your browser.",
        2: "Location unavailable. Check your GPS or network connection.",
        3: "Request timed out. Try again."
      };
      output.textContent = messages[error.code] || "An unknown error occurred.";
    }
  const canvas = document.getElementById("myCanvas");
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "blue";
  ctx.fillRect(20, 20, 150, 60); // Draws a blue rectangle
  
    