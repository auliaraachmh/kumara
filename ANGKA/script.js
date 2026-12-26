document.addEventListener("DOMContentLoaded", () => {

  const ball = document.getElementById("ball");
  const targets = document.querySelectorAll(".target");
  const nextBtn = document.getElementById("nextBtn");

  const gamePage = document.getElementById("gamePage");
  const resultPage = document.getElementById("resultPage");
  const starsDiv = document.getElementById("stars");
  const resultText = document.getElementById("resultText");

  let isCorrect = false;

  /* DRAG */
  ball.addEventListener("dragstart", () => {
    ball.style.opacity = "0.5";
  });

  ball.addEventListener("dragend", () => {
    ball.style.opacity = "1";
  });

  /* DROP */
  targets.forEach(target => {
    target.addEventListener("dragover", e => e.preventDefault());

    target.addEventListener("drop", () => {
      isCorrect = target.dataset.value === "10";
    });
  });

  /* NEXT */
  nextBtn.addEventListener("click", () => {
    gamePage.classList.remove("active");
    resultPage.classList.add("active");

    if (isCorrect) {
      starsDiv.textContent = "⭐⭐⭐";
      resultText.textContent = "Hebat! Jawaban benar";
    } else {
      starsDiv.textContent = "⭐";
      resultText.textContent = "Jawaban kurang tepat!";
    }
  });

    document.getElementById("retryBtn").addEventListener("click", () => {
    location.reload();
    });

    document.getElementById("homeBtn").addEventListener("click", () => {
   window.location.href = "game-start.html";
    });


});
