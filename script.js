// BOOK NOW ...........................................



document.addEventListener("DOMContentLoaded", function() {

  const form = document.getElementById("reservationForm");
  const box = document.getElementById("successBox");

  form.addEventListener("submit", function(e) {
    e.preventDefault(); // page reload روکے گا

    // simple validation (extra safe)
    if(
      document.getElementById("name").value === "" ||
      document.getElementById("contact").value === "" ||
      document.getElementById("email").value === "" ||
      document.getElementById("guest").value === "" ||
      document.getElementById("date").value === "" ||
      document.getElementById("time").value === ""
    ){
      alert("❌ Please fill all fields!");
      return;
    }

    // show success message
    box.style.display = "block";

    // hide after 3 sec
    setTimeout(() => {
      box.style.display = "none";
    }, 3000);

    // form reset
    form.reset();

  });

});





// Open popup with dynamic data
document.querySelectorAll(".openPopup").forEach(button => {
  button.addEventListener("click", function() {

    document.getElementById("popupName").innerText = this.dataset.name;
    document.getElementById("popupPrice").innerText = this.dataset.price;
    document.getElementById("popupImg").src = this.dataset.img;
    document.getElementById("popupDesc").innerText = this.dataset.desc;

    document.getElementById("popup").style.display = "block";
  });
});

// Close popup
document.querySelector(".close-btn").onclick = function() {
  document.getElementById("popup").style.display = "none";
};

// Close when clicking outside
window.onclick = function(e) {
  if (e.target == document.getElementById("popup")) {
    document.getElementById("popup").style.display = "none";
  }
};

//   order-detail

