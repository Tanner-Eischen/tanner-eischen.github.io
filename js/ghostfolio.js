// All four observed decisions are embedded in the page for offline playback.
const replay = document.querySelector("#replay");
if (replay) {
  const choices = replay.querySelector(".replay-choices");
  const buttons = [...choices.querySelectorAll("button")];
  const explanations = [...replay.querySelectorAll(".replay-results li")];
  const output = replay.querySelector(".replay-verdict");
  const choose = (index) => {
    buttons.forEach((button, i) =>
      button.setAttribute("aria-pressed", String(i === index)),
    );
    const decision = explanations[index].querySelector("strong");
    const reason = explanations[index].querySelector("span");
    output.replaceChildren(decision.cloneNode(true), reason.cloneNode(true));
  };
  buttons.forEach((button, i) =>
    button.addEventListener("click", () => choose(i)),
  );
  choose(2);
  choices.hidden = false;
  output.hidden = false;
  replay.querySelector(".replay-results").hidden = true;
}
