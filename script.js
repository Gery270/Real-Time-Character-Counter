let textInput = document.querySelector("#text-input");
let charCount = document.querySelector("#char-count");

const maxChars = 50;

textInput.addEventListener("input", () => {
  let inputValue = textInput.value

  if (inputValue.length > maxChars) {
    inputValue = inputValue.slice(0, maxChars);
    textInput.value = inputValue
  }

  const count = inputValue.length
  charCount.textContent = `Character Count: ${count}/50`;

  if (count >= maxChars) {
    charCount.style.color = "red";
  }
  else {
    charCount.style.color = "rgb(67, 67, 67)"
  }
})