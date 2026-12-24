const moreButton = document.querySelector("#more-button");
const moreText = document.querySelector("#more-text");

moreButton.addEventListener("click", () => {
  const isHidden = moreText.hidden;

  moreText.hidden = !isHidden;
  moreButton.textContent = isHidden ? "Show less" : "Show more";
});