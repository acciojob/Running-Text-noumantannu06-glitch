 const speedInput = document.getElementById("speed");
    const textEl = document.getElementById("text");
    const fullText = "We love Programming!";

    let i = 0;
    let timerId = null;

    function startAnimation() {
      clearInterval(timerId);
      i = 0;
      textEl.textContent = "";

      const delay = 500 / Number(speedInput.value || 1);

      timerId = setInterval(() => {
        textEl.textContent += fullText[i];
        i++;

        if (i === fullText.length) {
          clearInterval(timerId);
        }
      }, delay);
    }

    speedInput.addEventListener("input", startAnimation);
    startAnimation();