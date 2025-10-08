// 🔍 Search Function for Pesticides (like subsidies one)
function searchState() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let states = document.getElementById("stateList").getElementsByClassName("state-card");

  for (let i = 0; i < states.length; i++) {
    let stateName = states[i].getElementsByTagName("h3")[0].innerText.toLowerCase();
    if (stateName.includes(input)) {
      states[i].style.display = "";
    } else {
      states[i].style.display = "none";
    }
  }
}
