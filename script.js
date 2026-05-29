const speedInput = document.getElementById("speed");
    const textEl = document.getElementById("text");
    const fullText = "We love Programming!";

    let timerId = null;

    function runText() {
      clearInterval(timerId);

      const speed = Number(speedInput.value) || 1;
      const delay = 500 / speed;

      let index = 0;
      textEl.textContent = "";

      timerId = setInterval(() => {
        textEl.textContent = fullText.slice(0, index + 1);
        index += 1;

        if (index >= fullText.length) {
          clearInterval(timerId);
        }
      }, delay);
    }

    speedInput.addEventListener("input", runText);
    runText();