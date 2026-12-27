const command = document.querySelector("#commande-terminal");
const copy = document.querySelector(".terminal-copy");
const feedback = document.querySelector(".terminal-feedback");

if (command && copy && feedback && navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    feedback.textContent = "";
    try {
      await navigator.clipboard.writeText(command.textContent);
      feedback.textContent = "Commande copiée.";
    } catch {
      window.getSelection()?.selectAllChildren(command);
      feedback.textContent = "Copie automatique impossible. Copiez la commande manuellement.";
    }
  });
}
