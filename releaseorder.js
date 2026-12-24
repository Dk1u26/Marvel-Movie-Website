var topBtn = document.querySelector(".top-btn");
window.onscroll = function() {
  if (topBtn) {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 50) {
      topBtn.style.display = "block";
    } else {
      topBtn.style.display = "none";
    }
  }
};
if (topBtn) {
  topBtn.onclick = function() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
}