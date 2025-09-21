
function toggleText() {
  let text = document.getElementById("toggleText");
  if (text) {
    text.style.display = (text.style.display === "none" || text.style.display === "") 
      ? "block" 
      : "none";
  }
}

function showDetails() {
  alert("Name: Hrit Singh\nRegistration No: 240905452\nPhone: 9175928556");
}
