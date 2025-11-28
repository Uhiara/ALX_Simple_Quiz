function checkAnswer() {
  const correctAnswer = "4";
  const selectedRadio = document.querySelector('input[name="quiz"]:checked');
  const feedback = document.getElementById("feedback");

  // --- Null Check (Handle case where no option is selected)
  if (selectedRadio === null) {
    feedback.textContent = "Please select an answer before submitting.";
    feedback.style.color = "orange";
    return; // do nothing if no answer chosen
  }

  const userAnswer = selectedRadio.value;

  if (userAnswer === correctAnswer) {
    feedback.textContent = "Correct! Well done.";
    feedback.style.color = "green";
  } else {
    feedback.textContent = "That's incorrect. Try again!";
    feedback.style.color = "red";
  }
}

// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  const submitButton = document.getElementById("submit-answer");

  // When button is clicked → run checkAnswer
  submitButton.addEventListener("click", checkAnswer);
});
