
const WHATSAPP_NUMBER = "";

const liveContact = /^[1-9]\d{7,14}$/.test(WHATSAPP_NUMBER);

// Restaurant menu
const menu = [
  {
    name: "Butter Chicken",
    price: 299,
    category: "Mains",
    diet: "Non-vegetarian",
    description: "Tandoor-grilled chicken in a silky tomato and butter gravy.",
    image: "butter-chicken.jpg"
  },
  {
    name: "Chicken Dum Biryani",
    price: 249,
    category: "Rice & breads",
    diet: "Non-vegetarian",
    description: "Fragrant basmati, tender chicken and slow-cooked spices.",
    image: "biryani.jpg"
  },
  {
    name: "Paneer Tikka",
    price: 229,
    category: "Starters",
    diet: "Vegetarian",
    description: "Charred paneer, peppers and onions with mint chutney.",
    image: "paneer.jpg"
  },
  {
    name: "Dal Makhani",
    price: 219,
    category: "Mains",
    diet: "Vegetarian",
    description: "Black lentils simmered with cream and warm spices.",
    image: "dal-makhani.jpg"
  },
  {
    name: "Garlic Naan",
    price: 69,
    category: "Rice & breads",
    diet: "Vegetarian",
    description: "Fluffy tandoor bread brushed with garlic butter.",
    image: "garlic-naan.jpg"
  },
  {
    name: "Gulab Jamun",
    price: 99,
    category: "Desserts & drinks",
    diet: "Vegetarian",
    description: "Warm milk dumplings in cardamom-scented syrup.",
    image: "gulab-jamun.jpg"
  },
  {
    name: "Mango Lassi",
    price: 119,
    category: "Desserts & drinks",
    diet: "Vegetarian",
    description: "Chilled mango and yoghurt, gently sweetened.",
    image: "mango-lassi.jpg"
  },
  {
    name: "Onion Pakora",
    price: 149,
    category: "Starters",
    diet: "Vegetarian",
    description: "Golden onion fritters with a tangy dipping chutney.",
    image: "onion-pakora.jpg"
  }
];

// Menu category filters
const filters = document.querySelector("#filters");
const dishes = document.querySelector("#dishes");

const categories = [
  "All dishes",
  ...new Set(menu.map(d => d.category)),
  "Vegetarian"
];

let current = "All dishes";

// Display menu items
function showMenu(category) {
  current = category;

  filters.querySelectorAll("button").forEach(button => {
    button.setAttribute(
      "aria-pressed",
      String(button.textContent === category)
    );
  });

  dishes.replaceChildren();

  const items = menu.filter(d =>
    category === "All dishes" ||
    d.category === category ||
    (category === "Vegetarian" && d.diet === "Vegetarian")
  );

  for (const d of items) {
    const item = document.createElement("article");
    item.className = "dish";

    const img = document.createElement("img");
    img.src = d.image;
    img.alt = d.name;
    img.loading = "lazy";
    item.append(img);

    const body = document.createElement("div");
    body.className = "dish-body";

    const top = document.createElement("div");
    top.className = "dish-top";

    const title = document.createElement("h3");
    title.textContent = d.name;

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = "₹" + d.price;

    top.append(title, price);

    const desc = document.createElement("p");
    desc.textContent = d.description;

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = d.diet;

    body.append(top, desc, tag);
    item.append(body);
    dishes.append(item);
  }
}

// Create filter buttons
for (const category of categories) {
  const button = document.createElement("button");

  button.type = "button";
  button.className = "filter";
  button.textContent = category;

  button.addEventListener("click", () => {
    showMenu(category);
  });

  filters.append(button);
}

showMenu(current);

// Mobile navigation
const toggle = document.querySelector(".mobile-toggle");
const nav = document.querySelector("#nav");

function closeNav() {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeNav);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeNav();
  }
});

// Reservation date and time
const dateInput = document.querySelector("#date");
const timeInput = document.querySelector("#time");

function bengaluruNow() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(new Date());

  const get = key =>
    parts.find(part => part.type === key).value;

  return {
    date: get("year") + "-" + get("month") + "-" + get("day"),
    time: get("hour") + ":" + get("minute")
  };
}

dateInput.min = bengaluruNow().date;

function fillTimes() {
  const now = bengaluruNow();
  const selected = timeInput.value;

  timeInput.replaceChildren(
    new Option("Select time", "")
  );

  for (let h = 11; h <= 21; h++) {
    for (let m of [0, 30]) {
      const value =
        String(h).padStart(2, "0") +
        ":" +
        String(m).padStart(2, "0");

      if (dateInput.value === now.date && value <= now.time) {
        continue;
      }

      const label =
        (h % 12 || 12) +
        ":" +
        String(m).padStart(2, "0") +
        (h >= 12 ? " pm" : " am");

      timeInput.add(new Option(label, value));
    }
  }

  if ([...timeInput.options].some(option => option.value === selected)) {
    timeInput.value = selected;
  }
}

dateInput.addEventListener("change", fillTimes);

fillTimes();

// Reservation enquiry form
const form = document.querySelector("#booking");
const feedback = document.querySelector("#feedback");

// WhatsApp integration
function openWhatsApp(message) {
  window.open(
    "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message),
    "_blank",
    "noopener,noreferrer"
  );
}

if (liveContact) {
  document.querySelector("#booking-mode").textContent =
    "Your enquiry will open in WhatsApp. Send it to the restaurant yourself. Only the restaurant can confirm availability.";

  document.querySelector("#booking-button").textContent =
    "Continue to WhatsApp";

  document.querySelector("#contact-text").textContent =
    "WhatsApp: +" + WHATSAPP_NUMBER;
}

// Validate reservation details
form.addEventListener("submit", event => {
  event.preventDefault();

  feedback.hidden = false;

  const data = Object.fromEntries(new FormData(form));
  const now = bengaluruNow();
  const phoneDigits = data.phone.replace(/\D/g, "");

  if (
    data.name.trim().length < 2 ||
    !/^\+?[0-9 ()-]+$/.test(data.phone) ||
    phoneDigits.length < 10 ||
    phoneDigits.length > 15
  ) {
    feedback.textContent =
      "Please enter a valid name and phone number (10 to 15 digits).";
    return;
  }

  if (
    !data.date ||
    !data.time ||
    !data.guests ||
    data.date < now.date ||
    (data.date === now.date && data.time <= now.time)
  ) {
    feedback.textContent =
      "Please select a future date, time and party size.";
    fillTimes();
    return;
  }

  const message =
    "Hello The Spice House, I'd like to enquire about a table.\n" +
    "Name: " + data.name.trim() + "\n" +
    "Phone: " + data.phone + "\n" +
    "Date: " + data.date + "\n" +
    "Time: " + data.time + " IST\n" +
    "Guests: " + data.guests +
    (data.notes.trim() ? "\nNotes: " + data.notes.trim() : "");

  if (liveContact) {
    feedback.textContent =
      "Continue in WhatsApp to send your enquiry. Your table is not confirmed.";

    openWhatsApp(message);
  } else {
    feedback.textContent =
      "Demo enquiry preview (not sent)\n\n" +
      message +
      "\n\nNo reservation has been made.";
  }
});

// WhatsApp contact button
document.querySelector("#whatsapp").addEventListener("click", () => {
  if (liveContact) {
    openWhatsApp(
      "Hello The Spice House, I'd like to enquire about your restaurant."
    );
  } else {
    document.querySelector("#contact-status").textContent =
      "Demo mode: a real business WhatsApp number must be configured first.";
  }
});
