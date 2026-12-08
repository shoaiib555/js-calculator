const screen = document.getElementById("screen");
const button = document.querySelectorAll("button");

let string = ""; // it defines as variable as memeory of calculator
button.forEach((number) => {
  number.addEventListener("click", (event) => {
    let btnText = event.target.innerText;

    if (btnText == "AC") {
      string = "";
      screen.value = string;
    } else if (btnText == "Sqrt") {
      string = Math.sqrt(string); // Math.sqrt => built function
      screen.value = string;
    } else if (btnText == "=") {
      string = eval(string);
      screen.value = string;
    } else if (btnText == "C") {
      string = string.toString().slice(0, -1);
      screen.value = string;
    } else {
      string += btnText;
      //string = string + btnText. it works like firslty click 1 button ,store 1 value secondly then click + , store read + button. Third click 2 button , store value 2 .like this updation variable works

      //  Only number & operator buttons ADD new characters.thta why updation processs occurs only here.string  += btnText;
      screen.value = string;
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    string = eval(string);
    screen.value = string;
  }
});
