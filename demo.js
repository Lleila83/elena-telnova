const replies = {
  price: "Цена зависит от размеров, материалов и наполнения. Мастер уточнит детали и сможет сориентировать вас по стоимости.",
  master: "В рабочем боте можно оставить контакты, чтобы мастер связался с вами. Здесь можно посмотреть, как устроен разговор."
};

const output = document.querySelector("#chat-output");
const choices = document.querySelector(".chat-choices");
const buttons = choices.querySelectorAll("button");
for (const button of buttons) button.setAttribute("aria-pressed", "false");

choices.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-question]");
  if (!button) return;

  const question = document.createElement("p");
  question.className = "bubble customer-bubble";
  question.textContent = button.textContent;

  const answer = document.createElement("p");
  answer.className = "bubble bot-bubble";
  answer.textContent = replies[button.dataset.question];

  for (const choice of buttons) {
    choice.setAttribute("aria-pressed", String(choice === button));
  }
  output.replaceChildren(question, answer);
});
