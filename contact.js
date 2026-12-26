// На компьютере звонить и писать СМС нечем, поэтому кнопка копирует номер
const computer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const call = document.querySelector("#call");
const sms = document.querySelector("#sms");
const copyStatus = document.querySelector("#copy-status");

if (computer && call && sms && copyStatus) {
  const number = "+7 916 831-31-91";
  sms.hidden = true;
  const button = document.createElement("button");
  button.type = "button";
  button.id = "call";
  button.className = call.className;
  button.textContent = "Скопировать номер";
  call.replaceWith(button);
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(number);
      copyStatus.textContent = "Номер скопирован";
    } catch {
      copyStatus.textContent = "Скопируйте номер вручную: " + number;
    }
  });
}
