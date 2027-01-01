(() => {
  const film = document.querySelector(".film");
  if (!film) return;
  const v = film.querySelector("video");
  film.querySelector("button").addEventListener("click", () => { film.classList.add("an"); v.controls = true; v.play(); v.focus(); });
})();
