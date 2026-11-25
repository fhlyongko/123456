function prepareWorksheetForPrint() {
  for (const field of document.querySelectorAll("textarea")) {
    let answer = field.nextElementSibling;
    if (!answer || !answer.classList.contains("print-answer")) {
      answer = document.createElement("div");
      answer.className = "print-answer";
      field.after(answer);
    }
    answer.textContent = field.value;
  }
  document.documentElement.classList.add("worksheet-print-ready");
}

window.addEventListener("beforeprint", prepareWorksheetForPrint);
