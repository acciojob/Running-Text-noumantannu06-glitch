 const speedInput = document.getElementById("speed");
    const textEl = document.getElementById("text");
    const fullText = "We love Programming!";

    let index = 0;
    let timerId;

    function startTyping() {
      clearInterval(timerId);
      index = 0;
      textEl.textContent = "";

      const delay = 500 / Number(speedInput.value || 1);

      timerId = setInterval(() => {
        textEl.textContent += fullText[index];
        index++;

        if (index >= fullText.length) {
          clearInterval(timerId);
        }
      }, delay);
    }

    speedInput.addEventListener("input", startTyping);

    startTyping();