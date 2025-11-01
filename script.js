const inputs = document.querySelectorAll(".radio_button");
const labels = document.querySelectorAll(".overlay_text");

inputs.forEach((input) => {
  input.addEventListener("change", function () {
    if (this.checked) {
      labels.forEach((label) => {
        if (label.htmlFor === this.id) {
          label.style.color = "black";
        }
      });
    }
  });
});

let isHovering = false;
inputs.forEach((input) => {
  input.addEventListener("mouseover", function () {
    isHovering = true;
    if (isHovering) {
      labels.forEach((label) => {
        if (this.id === label.htmlFor) {
          label.style.color = "black";
        }
      });
    }
  });
  input.addEventListener("mouseout", () => {
    labels.forEach((label) => {
      label.style.color = "white";
    });
  });
});
