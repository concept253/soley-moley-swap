/* Soley Moley Swap: vanilla JS, shared by four semantic HTML pages. */
"use strict";
(() => {
  const LISTING_KEY = "soleyMoley.listings.v1";
  const FAVORITE_KEY = "soleyMoley.favorites.v1";
  const FALLBACK = "assets/images/fallback.svg";
  const TYPES = [
    "Sneakers",
    "Running",
    "Basketball",
    "Boots",
    "Sandals",
    "Loafers",
    "Clogs",
    "Hiking",
    "Dress shoes",
    "Flats",
    "Heels",
    "Slippers",
    "Slides",
    "Cleats",
    "Work shoes",
    "Other",
  ];
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const money = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(value);
  let toastTimer;
  let storageWarning = "";
  const toast = (message) => {
    $("#toast").textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      $("#toast").textContent = "";
    }, 4200);
  };
  // Parse defensively: malformed saved JSON must never stop the UI from loading.
  function readArray(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      storageWarning =
        "Saved data could not be read. You can still browse the sample catalog.";
      return [];
    }
  }
  function persist(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      toast(
        "Browser storage is unavailable or full. This change was not saved.",
      );
      return false;
    }
  }
  function safeImage(url) {
    if (typeof url !== "string") return FALLBACK;
    if (/^assets\/images\/[a-z0-9-]+\.(jpg|svg)$/.test(url)) return url;
    try {
      const parsed = new URL(url);
      return parsed.protocol === "https:" ? parsed.href : FALLBACK;
    } catch {
      return FALLBACK;
    }
  }
  function validListing(item) {
    return (
      item &&
      typeof item.id === "string" &&
      item.id.startsWith("local-") &&
      [
        "name",
        "brand",
        "type",
        "size",
        "audience",
        "condition",
        "description",
        "image",
      ].every((key) => typeof item[key] === "string") &&
      item.name.trim().length > 0 &&
      item.name.length <= 80 &&
      item.brand.length <= 40 &&
      TYPES.includes(item.type) &&
      ["Men", "Women", "Unisex", "Kids"].includes(item.audience) &&
      ["New", "Like new", "Good"].includes(item.condition) &&
      Number.isFinite(item.price) &&
      item.price >= 1 &&
      item.price <= 500 &&
      Number(item.size) >= 1 &&
      Number(item.size) <= 18 &&
      (Number(item.size) * 2) % 1 === 0 &&
      Number.isFinite(item.createdAt) &&
      item.description.length <= 1000
    );
  }
  let custom = readArray(LISTING_KEY).filter(validListing);
  let listings = [...window.SEED_LISTINGS, ...custom];
  let favorites = new Set(
    readArray(FAVORITE_KEY).filter(
      (id) => typeof id === "string" && listings.some((item) => item.id === id),
    ),
  );
  const node = (tag, cls, text) => {
    const element = document.createElement(tag);
    if (cls) element.className = cls;
    if (text !== undefined) element.textContent = text;
    return element;
  };
  function shoeImage(item) {
    const image = node("img");
    image.src = safeImage(item.image);
    image.alt = item.sample
      ? `${item.name}, illustrative sample listing image`
      : item.name;
    image.width = 700;
    image.height = 520;
    image.loading = "lazy";
    image.addEventListener(
      "error",
      () => {
        image.src = FALLBACK;
      },
      { once: true },
    );
    return image;
  }
  function updateFavoriteButtons() {
    document.querySelectorAll("[data-save]").forEach((button) => {
      const saved = favorites.has(button.dataset.save);
      button.setAttribute("aria-pressed", String(saved));
      button.textContent = saved ? "♥ Saved" : "♡ Save";
      const item = listings.find((item) => item.id === button.dataset.save);
      button.setAttribute(
        "aria-label",
        `${saved ? "Remove" : "Save"} ${item?.name || "shoe"} ${saved ? "from" : "to"} favorites`,
      );
    });
    document.querySelectorAll(".favorite-count").forEach((el) => {
      el.textContent = favorites.size;
    });
  }
  function saveButton(item) {
    const button = node("button", "save-button");
    button.type = "button";
    button.dataset.save = item.id;
    return button;
  }
  function card(item, preview = false) {
    const article = node("article", "product-card");
    let photo;
    if (preview) photo = node("div", "image-button");
    else {
      photo = node("button", "image-button");
      photo.type = "button";
      photo.setAttribute("aria-label", `View ${item.name}`);
      photo.dataset.details = item.id;
    }
    photo.append(
      shoeImage(item),
      node("span", "condition-tag", item.condition),
    );
    article.append(photo, node("p", "brand-label", item.brand));
    const title = node(preview ? "h3" : "button", "product-name", item.name);
    if (!preview) {
      title.type = "button";
      title.dataset.details = item.id;
    }
    article.append(
      title,
      node("p", "card-meta", `${item.type} · ${item.audience} US ${item.size}`),
    );
    const bottom = node("div", "card-bottom");
    bottom.append(node("span", "price", money(item.price)));
    if (!preview) bottom.append(saveButton(item));
    article.append(bottom);
    return article;
  }
  function renderCards(target, items) {
    target.replaceChildren(...items.map((item) => card(item)));
    updateFavoriteButtons();
  }
  function toggleFavorite(id) {
    const next = new Set(favorites);
    next.has(id) ? next.delete(id) : next.add(id);
    if (!persist(FAVORITE_KEY, [...next])) return;
    favorites = next;
    updateFavoriteButtons();
    toast(
      favorites.has(id)
        ? "Added to your saved pairs."
        : "Removed from saved pairs.",
    );
    if (document.body.dataset.page === "favorites") renderFavorites();
  }
  // Native dialog provides focus containment and Escape-to-close behavior.
  const dialog = $("#product-dialog");
  function showDetails(id) {
    const item = listings.find((item) => item.id === id);
    if (!item) return;
    const layout = node("div", "detail-layout");
    const visual = node("div");
    const image = shoeImage(item);
    image.className = "detail-photo";
    image.loading = "eager";
    visual.append(image);
    const controls = node("div", "photo-controls");
    for (const [label, mode] of [
      ["Full image", "full"],
      ["Detail crop", "crop"],
    ]) {
      const button = node("button", "", label);
      button.type = "button";
      button.setAttribute("aria-pressed", String(mode === "full"));
      button.addEventListener("click", () => {
        image.style.objectFit = mode === "crop" ? "none" : "cover";
        image.style.objectPosition = "center";
        controls
          .querySelectorAll("button")
          .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      });
      controls.append(button);
    }
    visual.append(
      controls,
      node(
        "p",
        "disclosure",
        item.sample
          ? "Sample listing. Photos are illustrative; some styles use category illustrations. Prices and availability are fictional."
          : "Your local sample listing. Check the image and description for details.",
      ),
    );
    const details = node("div");
    details.append(node("p", "eyebrow", item.brand));
    const heading = node("h2", "detail-title", item.name);
    heading.id = "detail-title";
    details.append(heading, node("p", "detail-price", money(item.price)));
    const meta = node("div", "detail-meta");
    for (const [label, value] of [
      ["Style", item.type],
      ["US size", `${item.audience} ${item.size}`],
      ["Condition", item.condition],
      ["Listing", item.sample ? "Sample inventory" : "Your listing"],
    ]) {
      const part = node("div");
      part.append(node("span", "", label), document.createTextNode(value));
      meta.append(part);
    }
    details.append(
      meta,
      node("p", "detail-description", item.description),
      saveButton(item),
    );
    if (!item.sample) {
      const remove = node("button", "delete-button", "Delete my listing");
      remove.type = "button";
      remove.addEventListener("click", () => {
        const remaining = custom.filter((x) => x.id !== id);
        if (!persist(LISTING_KEY, remaining)) return;
        custom = remaining;
        listings = [...window.SEED_LISTINGS, ...custom];
        favorites.delete(id);
        persist(FAVORITE_KEY, [...favorites]);
        dialog.close();
        renderPage();
        toast("Your local listing was deleted.");
      });
      details.append(document.createElement("br"), remove);
    }
    layout.append(visual, details);
    $("#detail-content").replaceChildren(layout);
    updateFavoriteButtons();
    dialog.showModal();
  }
  $(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      )
        dialog.close();
    }
  });
  document.addEventListener("click", (event) => {
    const saved = event.target.closest("[data-save]");
    const details = event.target.closest("[data-details]");
    if (saved) toggleFavorite(saved.dataset.save);
    else if (details) showDetails(details.dataset.details);
  });
  const menu = $(".menu-toggle");
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    $("#main-nav").classList.toggle("open", open);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menu.setAttribute("aria-expanded", "false");
      $("#main-nav").classList.remove("open");
    }
  });
  function options(select, values) {
    for (const value of values) {
      const option = node("option", "", value);
      option.value = value;
      select.append(option);
    }
  }
  function catalog() {
    const form = $("#filters");
    const search = $("#search").value.trim().toLowerCase();
    const max = Number($("#max-price").value);
    $("#price-output").value = money(max);
    let matches = listings.filter(
      (item) =>
        (!search ||
          `${item.name} ${item.brand} ${item.type}`
            .toLowerCase()
            .includes(search)) &&
        (!$("#brand").value || item.brand === $("#brand").value) &&
        (!$("#type").value || item.type === $("#type").value) &&
        (!$("#audience").value || item.audience === $("#audience").value) &&
        (!$("#size").value || Number(item.size) === Number($("#size").value)) &&
        (!$("#condition").value || item.condition === $("#condition").value) &&
        item.price <= max,
    );
    if ($("#sort").value === "low") matches.sort((a, b) => a.price - b.price);
    if ($("#sort").value === "high") matches.sort((a, b) => b.price - a.price);
    if ($("#sort").value === "new")
      matches.sort((a, b) => b.createdAt - a.createdAt);
    $("#results-count").textContent =
      `${matches.length} ${matches.length === 1 ? "pair" : "pairs"} found`;
    $("#empty-state").hidden = matches.length > 0;
    renderCards($("#catalog-grid"), matches);
  }
  function initCatalog() {
    options($("#brand"), [...new Set(listings.map((x) => x.brand))].sort());
    options($("#type"), TYPES);
    options(
      $("#size"),
      [...new Set(listings.map((x) => x.size))].sort(
        (a, b) => Number(a) - Number(b),
      ),
    );
    const params = new URLSearchParams(location.search);
    for (const key of ["type", "brand", "search"]) {
      if (params.has(key)) $("#" + key).value = params.get(key);
    }
    if (params.has("created"))
      toast(
        "Your listing was saved in this browser. Find it under Newest first.",
      );
    $("#filters").addEventListener("submit", (e) => e.preventDefault());
    $("#filters").addEventListener("input", catalog);
    $("#filters").addEventListener("change", catalog);
    $("#filters").addEventListener("reset", () => {
      requestAnimationFrame(catalog);
      history.replaceState(null, "", location.pathname);
    });
    catalog();
  }
  function renderFavorites() {
    const saved = listings.filter((item) => favorites.has(item.id));
    renderCards($("#favorites-grid"), saved);
    $("#empty-state").hidden = saved.length > 0;
    $("#saved-count").textContent =
      `${saved.length} ${saved.length === 1 ? "saved pair" : "saved pairs"}`;
  }
  function initForm() {
    options($("#shoe-type"), TYPES);
    options(
      $("#brand-options"),
      [...new Set(listings.map((x) => x.brand))].sort(),
    );
    const form = $("#listing-form");
    function preview() {
      const data = new FormData(form);
      const example = {
        name: data.get("name")?.trim() || "Your next great listing",
        brand: data.get("brand")?.trim() || "YOUR BRAND",
        type: data.get("type") || "Shoe type",
        audience: data.get("audience") || "Sizing group",
        size: data.get("size") || "—",
        condition: data.get("condition") || "Condition",
        price: Number(data.get("price")) || 0,
        image: safeImage(data.get("image") || ""),
      };
      $("#listing-preview").replaceChildren(card(example, true));
    }
    form.addEventListener("input", preview);
    form.addEventListener("change", preview);
    preview();
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const error = $("#form-errors");
      error.textContent = "";
      const image = String(data.get("image")).trim();
      if (!image.startsWith("https://")) {
        error.textContent =
          "Please enter a photo URL that starts with https://.";
        error.focus();
        return;
      }
      if (
        ["name", "brand", "description"].some(
          (key) =>
            String(data.get(key)).trim().length <
            (key === "description" ? 20 : 1),
        )
      ) {
        error.textContent =
          "Enter a shoe name, brand, and a description of at least 20 characters. Spaces alone do not count.";
        error.focus();
        return;
      }
      const item = {
        id:
          "local-" +
          (crypto.randomUUID
            ? crypto.randomUUID()
            : Date.now() + "-" + Math.random().toString(36).slice(2)),
        name: String(data.get("name")).trim(),
        brand: String(data.get("brand")).trim(),
        type: data.get("type"),
        audience: data.get("audience"),
        size: String(Number(data.get("size"))),
        condition: data.get("condition"),
        price: Number(data.get("price")),
        description: String(data.get("description")).trim(),
        image: safeImage(image),
        createdAt: Date.now(),
        sample: false,
      };
      if (!validListing(item)) {
        error.textContent =
          "Please check the size, price, and required fields.";
        error.focus();
        return;
      }
      const next = [...custom, item];
      if (!persist(LISTING_KEY, next)) return;
      location.href = "browse.html?created=" + encodeURIComponent(item.id);
    });
  }
  function renderPage() {
    const page = document.body.dataset.page;
    if (page === "home")
      renderCards(
        $("#featured-grid"),
        listings.filter((x) =>
          ["sample-1", "sample-3", "sample-4", "sample-18"].includes(x.id),
        ),
      );
    if (page === "browse") catalog();
    if (page === "favorites") renderFavorites();
    updateFavoriteButtons();
  }
  const page = document.body.dataset.page;
  if (page === "browse") initCatalog();
  else if (page === "sell") initForm();
  else renderPage();
  updateFavoriteButtons();
  if (storageWarning) toast(storageWarning);
  // Keep the catalog and saved count consistent when another tab changes local data.
  window.addEventListener("storage", (event) => {
    if (![LISTING_KEY, FAVORITE_KEY, null].includes(event.key)) return;
    custom = readArray(LISTING_KEY).filter(validListing);
    listings = [...window.SEED_LISTINGS, ...custom];
    favorites = new Set(
      readArray(FAVORITE_KEY).filter((id) => listings.some((x) => x.id === id)),
    );
    if (page === "browse") {
      for (const [id, values] of [
        ["brand", [...new Set(listings.map((x) => x.brand))].sort()],
        [
          "size",
          [...new Set(listings.map((x) => x.size))].sort(
            (a, b) => Number(a) - Number(b),
          ),
        ],
      ]) {
        const select = $("#" + id),
          value = select.value;
        while (select.options.length > 1) select.remove(1);
        options(select, values);
        select.value = value;
      }
    }
    renderPage();
  });
})();
