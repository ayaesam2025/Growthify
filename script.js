
function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  const icon = document.getElementById("menuIcon");

  menu.classList.toggle("hidden");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
}

const form = document.getElementById("form");
const msg = document.getElementById("msg");

form.addEventListener("submit", function(e){
  e.preventDefault();
  msg.classList.remove("hidden");
  form.reset();

  setTimeout(()=>{
    msg.classList.add("hidden");
  },3000);
});
