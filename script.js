/*
  PANCHAYAT PRAMUKH CAFE — easy customisation file
  Edit menuItems below to change names, descriptions, prices, categories or images.
  Categories supported: "food" and "drinks".
*/

const menuItems = [
  {
    name: "Chilli Potato",
    category: "food",
    label: "Panchayat favourite",
    description: "Crispy potato tossed in a bold, glossy chilli sauce.",
    price: "Confirm price",
    image: "assets/chilli-potato.png",
    alt: "A serving of chilli potato"
  },
  {
    name: "Fried Rice",
    category: "food",
    label: "From the wok",
    description: "A comforting plate of rice tossed with vegetables.",
    price: "₹90",
    image: "assets/fried-rice.png",
    alt: "Vegetable fried rice served on a black plate"
  },
  {
    name: "Anjeer Shake",
    category: "drinks",
    label: "Thick & creamy",
    description: "A creamy fig shake finished with a generous nut topping.",
    price: "₹170",
    image: "assets/anjeer-shake.png",
    alt: "Anjeer shake topped with chopped nuts"
  },
  {
    name: "Masala Sting Mojito",
    category: "drinks",
    label: "Cool down",
    description: "A chilled, fizzy mocktail with mint and a masala twist.",
    price: "₹120",
    image: "assets/masala-sting-mojito.png",
    alt: "Red masala Sting mojito in a tall glass"
  },
  {
    name: "Veggie Wrap",
    category: "food",
    label: "Quick bite",
    description: "A grilled wrap with a savoury vegetable filling.",
    price: "₹85",
    image: "assets/veggie-wrap.png",
    alt: "Grilled veggie wrap on a black plate"
  },
  {
    name: "Cheese Garlic Bread",
    category: "food",
    label: "Cheesy favourite",
    description: "Toasted garlic bread topped with melted cheese and herbs.",
    price: "₹90",
    image: "assets/cheese-garlic-bread.png",
    alt: "Cheese garlic bread slices on a serving tray"
  }
];

const menuGrid = document.querySelector("#menuGrid");
const filterButtons = document.querySelectorAll(".filter-button");

function createMenuCard(item, index) {
  const card = document.createElement("article");
  card.className = "menu-card";
  card.style.animationDelay = `${index * 55}ms`;
  card.innerHTML = `
    <div class="menu-card-visual">
      <img src="${item.image}" alt="${item.alt}" loading="lazy">
    </div>
    <p class="menu-card-category">${item.label}</p>
    <h3>${item.name}</h3>
    <p class="menu-card-description">${item.description}</p>
    <div class="menu-card-price">${item.price === "Confirm price" ? item.price : item.price}</div>
  `;
  return card;
}

function renderMenu(filter = "all") {
  const visibleItems = filter === "all"
    ? menuItems
    : menuItems.filter((item) => item.category === filter);

  menuGrid.replaceChildren();

  if (!visibleItems.length) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "menu-empty";
    emptyMessage.textContent = "More favourites are being added. Check back soon.";
    menuGrid.appendChild(emptyMessage);
    return;
  }

  visibleItems.forEach((item, index) => menuGrid.appendChild(createMenuCard(item, index)));
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((candidate) => {
      const active = candidate === button;
      candidate.classList.toggle("is-active", active);
      candidate.setAttribute("aria-pressed", String(active));
    });
    renderMenu(button.dataset.filter);
  });
});

// Header changes from transparent to a solid cafe-colour bar after scrolling.
const siteHeader = document.querySelector("#siteHeader");
function updateHeader() {
  siteHeader.classList.toggle("scrolled", window.scrollY > 35);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Small-screen navigation.
const navToggle = document.querySelector("#navToggle");
const siteNav = document.querySelector("#siteNav");
navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  navToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  siteNav.classList.toggle("is-open", !expanded);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Reveal sections gently as visitors scroll down the page.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Keep the footer year current automatically.
document.querySelector("#currentYear").textContent = new Date().getFullYear();

// Initial menu render.
renderMenu();
