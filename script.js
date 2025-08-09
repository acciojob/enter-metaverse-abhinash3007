//your JS code here. If required.
function enterBtn(){
	const statusElement = document.getElementById("status");
  const newHeading = document.createElement("h1");
  newHeading.textContent = "Entered Metaverse";
  statusElement.replaceWith(newHeading);
}
