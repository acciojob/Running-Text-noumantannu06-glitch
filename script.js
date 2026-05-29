//your JS code here. If required.
    const textEl = document.getElementById("text");
    const speedEl = document.getElementById("speed");
    const text = "We love Programming!";

    let index = 0;
    let timer;

    function typeText() {
      const speed = 500 / Number(speedEl.value || 1);

      textEl.textContent = text.slice(0, index + 1);
      index++;

      if (index < text.length) {
        timer = setTimeout(typeText, speed);
      }
    }

    speedEl.addEventListener("input", () => {
      clearTimeout(timer);
      index = 0;
      textEl.textContent = "";
      typeText();
    });

    typeText();

