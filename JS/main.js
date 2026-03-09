// ==========================
// DEFAULT DARK MODE
// ==========================
document.documentElement.classList.add("dark")

// ==========================
// TAILWIND CONFIG
// ==========================

tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: "#FF6B35"
      }
    }
  }
};


// ==========================
// MOBILE MENU
// ==========================

const mobileBtn = document.getElementById("mobileBtn");
const mobileMenu = document.getElementById("mobileMenu");

mobileBtn.onclick = () => {
  mobileMenu.classList.toggle("hidden");

  // change ☰ to X
  mobileBtn.innerText = mobileBtn.innerText === "☰" ? "✕" : "☰";
};


// ==========================
// DARK MODE
// ==========================

// const darkToggle = document.getElementById("darkToggle");
// const themeIcon = document.getElementById("theme-button");

// darkToggle.onclick = () => {

//   document.documentElement.classList.toggle("dark");

//   if (document.documentElement.classList.contains("dark")) {
//     themeIcon.classList.remove("uil-moon");
//     themeIcon.classList.add("uil-sun");
//   } else {
//     themeIcon.classList.remove("uil-sun");
//     themeIcon.classList.add("uil-moon");
//   }

// };

const darkToggle = document.getElementById("darkToggle")
const themeIcon = document.getElementById("theme-button")

// default dark mode
document.documentElement.classList.add("dark")

darkToggle.onclick = () => {

    document.documentElement.classList.toggle("dark")

    if(document.documentElement.classList.contains("dark")){
        themeIcon.classList.remove("uil-moon")
        themeIcon.classList.add("uil-sun")
    }else{
        themeIcon.classList.remove("uil-sun")
        themeIcon.classList.add("uil-moon")
    }

}


// ==========================
// ANIMATED COUNTERS
// ==========================

function counter(id, target) {

  let num = 0;
  let step = target / 100;

  let interval = setInterval(() => {

    num += step;

    if (num >= target) {
      num = target;
      clearInterval(interval);
    }

    document.getElementById(id).innerText =
      Math.floor(num).toLocaleString();

  }, 20);
}

counter("users", 12340);
counter("revenue", 54230);
counter("orders", 1820);


// ==========================
// GROWTH COUNTER
// ==========================

let growth = 0;

let g = setInterval(() => {

  growth++;

  if (growth >= 34) clearInterval(g);

  document.getElementById("growth").innerText = growth + "%";

}, 40);


// ==========================
// ACTIVITY TABLE DATA
// ==========================

const data = [
  ["Bayo", "Subscription", "₦10,000", "Success"],
  ["Toke", "Upgrade", "₦30,000", "Success"],
  ["Gbayi", "Purchase", "₦35,000", "Pending"],
  ["Ope", "Subscription", "₦50,000", "Success"]
];

let table = document.getElementById("activityTable");

data.forEach(d => {

  let row = `
  <tr class="border-b">
    <td class="p-4">${d[0]}</td>
    <td class="p-4">${d[1]}</td>
    <td class="p-4">${d[2]}</td>
    <td class="p-4">${d[3]}</td>
  </tr>
  `;

  table.innerHTML += row;

});


// ==========================
// BILLING TOGGLE
// ==========================

const billingToggle = document.getElementById("billingToggle");
const price1 = document.getElementById("price1");
const price2 = document.getElementById("price2");
const price3 = document.getElementById("price3");

billingToggle.onchange = () => {

  if (billingToggle.checked) {

    price1.innerHTML = "₦15,000";
    price2.innerHTML = "₦77,000";
    price3.innerHTML = "₦500,000";

  } else {

    price1.innerHTML = "₦9,000";
    price2.innerHTML = "₦29,000";
    price3.innerHTML = "₦99,000";

  }

};


// ==========================
// PRICING MODAL
// ==========================

function selectPlan(name) {

  let modal = `
  <div id="modal" class="fixed inset-0 bg-black/60 flex items-center justify-center">
    <div class="bg-white p-10 rounded-xl text-center max-w-sm">
      <h3 class="text-2xl font-bold mb-4">${name} Plan</h3>
      <p class="mb-6">Proceed to secure checkout simulation.</p>

      <button onclick="closeModal()" 
      class="bg-brand text-white px-6 py-2 rounded">
      Continue
      </button>
    </div>
  </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modal);
}

function closeModal() {
  document.getElementById("modal").remove();
}


// ==========================
// CONTACT FORM
// ==========================

const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

contactForm.addEventListener("submit", (e) => {

  e.preventDefault();

  formMsg.classList.remove("hidden");

  contactForm.reset();

});


// ==========================
// SCROLL REVEAL
// ==========================

const observer = new IntersectionObserver(entries => {

  entries.forEach(e => {

    if (e.isIntersecting) {
      e.target.classList.add("active");
    }

  });

});

document.querySelectorAll(".reveal")
.forEach(el => observer.observe(el));