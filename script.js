const speedInput = document.getElementById("speed");
    const textEl = document.getElementById("text");
    const message = "We love Programming!";

    let index = 0;
    let timerId = null;

    function startTyping() {
      clearInterval(timerId);
      index = 0;
      textEl.textContent = "";

      const delay = 500 / Number(speedInput.value || 1);

      timerId = setInterval(() => {
        textEl.textContent += message[index];
        index += 1;

        if (index >= message.length) {
          clearInterval(timerId);
        }
      }, delay);
    }

    speedInput.addEventListener("input", startTyping);
    startTyping();