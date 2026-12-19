const form = document.querySelector("#search-form");
const input = document.querySelector("#search");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = input.value;
  result.textContent = "You searched for: " + query;
});
