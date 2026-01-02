function openDrawer() {
  document.getElementById("drawer").style.left = "0";
  document.getElementById("overlay").style.display = "block";
}

function closeDrawer() {
  document.getElementById("drawer").style.left = "-250px";
  document.getElementById("overlay").style.display = "none";
}
