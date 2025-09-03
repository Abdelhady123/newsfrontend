
document.getElementById('year').innerHTML = new Date().getFullYear()
//تطبيق ال كلاس على ال nav عند ال scroll
  document.addEventListener("DOMContentLoaded", function () {
    let navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {
      if (window.scrollY > 50) {
        navbar.classList.add("navbar-small");
      } else {
        navbar.classList.remove("navbar-small");
      }
    });
  });
