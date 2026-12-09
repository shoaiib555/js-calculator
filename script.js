const screen = document.getElementById("screen"); //acces html elements
const buttons = document.querySelectorAll("button");
let string = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    let btnText = event.target.innerText;
    if (btnText === "AC") {
      string = "";
    } else if (btnText === "C") {
      string = string.slice(0, -1);
    } else if (btnText === "=") {
      try {
        string = eval(string).toString();
      } catch (error) {
        string = "Syntax Error";
      }
    } else if (btnText === "Sqrt") {
      string = Math.sqrt(string);
    } else {
      if (/[\+\-\*\/]{2}/.test(string + btnText)) return;
      string += btnText;
    }
    screen.value = string;
  });
});

screen.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    string = screen.value;
    try {
      string = eval(string).toString();
    } catch (error) {
      string = "Syntax Error";
    }
    screen.value = string;
  }
});
