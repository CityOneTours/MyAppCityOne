document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu
  window.toggleMenu = function () {
    document.getElementById("navLinks")?.classList.toggle("active");
  };

  // Back-to-top button
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("show", window.scrollY > 200);
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Enquiry modal
  const modal = document.getElementById("enquiryModal");
  const enquiryBtn = document.getElementById("enquiryBtn");
  const closeBtn = document.querySelector(".close");

  if (modal && enquiryBtn) {
    enquiryBtn.addEventListener("click", () => {
      modal.style.display = "flex";
    });
  }

  if (modal && closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });

    window.addEventListener("click", (event) => {
      if (event.target === modal) {
        modal.style.display = "none";
      }
    });
  }

  // "Other" country: show a box to type the name
  const countrySelect = document.getElementById("country");
  const otherCountry = document.getElementById("otherCountry");

  function updateOtherCountry() {
    if (!countrySelect || !otherCountry) return;
    const isOther = countrySelect.value === "Other";
    otherCountry.hidden = !isOther;
    otherCountry.disabled = !isOther;
    otherCountry.required = isOther;
  }

  countrySelect?.addEventListener("change", updateOtherCountry);
  updateOtherCountry();

  // Country search with dropdown
  const searchBox = document.getElementById("countrySearch");

  if (searchBox) {
    const input = document.getElementById("countrySearchInput");
    const list = document.getElementById("countrySearchList");
    const clearBtn = document.getElementById("countrySearchClear");
    const toggleBtn = document.getElementById("countrySearchToggle");
    const empty = document.getElementById("countrySearchEmpty");
    const enquireBtn = document.getElementById("countrySearchEnquire");

    // Short names people may type
    const aliases = {
      "United Arab Emirates": ["uae", "dubai"],
      "United States of America": ["usa", "us"],
      "United Kingdom": ["uk", "england", "britain"],
    };

    // The country list comes from the cards, so new cards are searchable too
    const countries = Array.from(document.querySelectorAll(".destination-card"), (card) => {
      const name = card.querySelector(".destination-name").textContent.trim();
      return {
        card,
        name,
        terms: [name.toLowerCase(), ...(aliases[name] || [])],
        href: card.querySelector("a[href]").href,
        flag: card.querySelector(".card-flag")?.src,
      };
    });

    let matches = countries;
    let active = -1;

    function find(query) {
      const q = query.trim().toLowerCase();
      if (!q) return countries;
      const starts = (c) => c.terms.some((t) => t.startsWith(q));
      // Names that start with the text come first
      return countries
        .filter((c) => c.terms.some((t) => t.includes(q)))
        .sort((a, b) => Number(starts(b)) - Number(starts(a)));
    }

    function setActive(index) {
      active = index;
      Array.from(list.children).forEach((item, i) => {
        item.classList.toggle("active", i === index);
        item.setAttribute("aria-selected", String(i === index));
      });
      const item = list.children[index];
      if (item) {
        input.setAttribute("aria-activedescendant", item.id);
        item.scrollIntoView({ block: "nearest" });
      } else {
        input.removeAttribute("aria-activedescendant");
      }
    }

    function open() {
      list.hidden = matches.length === 0;
      input.setAttribute("aria-expanded", String(!list.hidden));
    }

    function close() {
      list.hidden = true;
      input.setAttribute("aria-expanded", "false");
      setActive(-1);
    }

    function render() {
      matches = find(input.value);
      list.replaceChildren(
        ...matches.map((country, i) => {
          const item = document.createElement("li");
          item.id = "countryOption" + i;
          item.setAttribute("role", "option");
          if (country.flag) {
            const img = document.createElement("img");
            img.src = country.flag;
            img.alt = "";
            img.loading = "lazy";
            item.append(img);
          }
          item.append(country.name);
          item.addEventListener("mousemove", () => setActive(i));
          item.addEventListener("click", () => choose(country));
          return item;
        })
      );
      countries.forEach((c) => (c.card.hidden = !matches.includes(c)));
      clearBtn.hidden = input.value === "";
      empty.hidden = matches.length > 0;
      setActive(input.value.trim() && matches.length ? 0 : -1);
    }

    function choose(country) {
      window.location.assign(country.href);
    }

    input.addEventListener("input", () => {
      render();
      open();
    });
    input.addEventListener("click", open);

    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (list.hidden) open();
        if (!matches.length) return;
        const step = event.key === "ArrowDown" ? 1 : -1;
        const next = active < 0 && step < 0 ? matches.length - 1 : active + step;
        setActive((next + matches.length) % matches.length);
      } else if (event.key === "Enter") {
        event.preventDefault();
        if (matches[active]) choose(matches[active]);
      } else if (event.key === "Escape" || event.key === "Tab") {
        close();
      }
    });

    toggleBtn.addEventListener("click", () => {
      if (list.hidden) {
        open();
        input.focus();
      } else {
        close();
      }
    });

    clearBtn.addEventListener("click", () => {
      input.value = "";
      render();
      input.focus();
      open();
    });

    document.addEventListener("click", (event) => {
      if (!searchBox.contains(event.target)) close();
    });

    // Nothing found: open the enquiry form with the typed country filled in
    enquireBtn.addEventListener("click", () => {
      if (!modal || !countrySelect || !otherCountry) return;
      countrySelect.value = "Other";
      updateOtherCountry();
      otherCountry.value = input.value.trim();
      modal.style.display = "flex";
    });

    // Coming back with the Back button can keep the old text
    window.addEventListener("pageshow", () => {
      render();
      close();
    });

    render();
  }

  // Make the entire destination card clickable
  document.querySelectorAll(".destination-card").forEach((card) => {
    const link = card.querySelector("a[href]");

    if (!link) return;

    card.style.cursor = "pointer";

    card.addEventListener("click", (event) => {
      // Let the arrow and other links work normally
      if (event.target.closest("a")) return;

      // Avoid navigating when selecting text
      if (window.getSelection()?.toString()) return;

      link.click();
    });
  });
});
