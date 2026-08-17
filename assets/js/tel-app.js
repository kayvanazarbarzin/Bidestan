"use strict";

(() => {
  const CONTACTS = Array.isArray(window.BIDESTAN_CONTACTS)
    ? window.BIDESTAN_CONTACTS
    : [];

  const elements = {
    tbody: document.querySelector("#tbody"),
    desktopTable: document.querySelector("#desktopTable"),
    table: document.querySelector("#desktopTable table"),
    mobileList: document.querySelector("#mobileList"),
    searchInput: document.querySelector("#search"),
    unitFilter: document.querySelector("#unitFilter"),
    resultCount: document.querySelector("#resultCount"),
    resultsStatus: document.querySelector("#resultsStatus"),
    clearSearch: document.querySelector("#clearSearch"),
    resetButton: document.querySelector("#resetBtn"),
    printButton: document.querySelector("#printBtn"),
    totalContacts: document.querySelector("#totalContacts"),
    totalUnits: document.querySelector("#totalUnits"),
    emptyDesktop: document.querySelector("#emptyDesktop"),
    emptyMobile: document.querySelector("#emptyMobile"),
    printMeta: document.querySelector("#printMeta"),
    toast: document.querySelector("#toast")
  };

  if (Object.values(elements).some((element) => !element)) {
    return;
  }

  const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
  const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  let toastTimer = 0;
  let statusTimer = 0;
  let lastRenderedCount = CONTACTS.length;

  function toEnglishDigits(value = "") {
    return String(value)
      .replace(/[۰-۹]/g, (digit) => String(FA_DIGITS.indexOf(digit)))
      .replace(/[٠-٩]/g, (digit) => String(AR_DIGITS.indexOf(digit)));
  }

  function normalize(value = "") {
    return toEnglishDigits(String(value))
      .normalize("NFKC")
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/\u200c/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLocaleLowerCase("fa");
  }

  function formatCount(value) {
    return Number(value).toLocaleString("fa-IR");
  }

  function appendHighlightedText(parent, value, query, fallback = "—") {
    const text = String(value || fallback);
    const rawQuery = String(query || "").trim();

    if (!rawQuery || !normalize(text).includes(normalize(rawQuery))) {
      parent.append(document.createTextNode(text));
      return;
    }

    const exactIndex = text.toLocaleLowerCase("fa").indexOf(
      rawQuery.toLocaleLowerCase("fa")
    );

    if (exactIndex < 0) {
      parent.append(document.createTextNode(text));
      return;
    }

    parent.append(document.createTextNode(text.slice(0, exactIndex)));
    const mark = document.createElement("mark");
    mark.textContent = text.slice(exactIndex, exactIndex + rawQuery.length);
    parent.append(mark);
    parent.append(document.createTextNode(text.slice(exactIndex + rawQuery.length)));
  }

  function createUnitBadge(unit, query) {
    if (!unit) {
      const missing = document.createElement("span");
      missing.className = "missing-value";
      missing.textContent = "بدون واحد";
      return missing;
    }

    const badge = document.createElement("span");
    badge.className = "unit-badge";
    appendHighlightedText(badge, unit, query);
    return badge;
  }

  function createPhone(phone) {
    if (!phone) {
      const missing = document.createElement("span");
      missing.className = "phone-missing";
      missing.textContent = "—";
      return missing;
    }

    const wrap = document.createElement("span");
    wrap.className = "phone-wrap";

    const copyButton = document.createElement("button");
    copyButton.className = "copy";
    copyButton.type = "button";
    copyButton.dataset.phone = phone;
    copyButton.title = "کپی شماره داخلی";
    copyButton.setAttribute("aria-label", `کپی شماره داخلی ${phone}`);
    copyButton.innerHTML = `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <rect x="8" y="8" width="11" height="11" rx="2" stroke="currentColor" stroke-width="1.7"/>
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" stroke-width="1.7"/>
      </svg>
    `;

    const number = document.createElement("span");
    number.className = "phone";
    number.textContent = phone;

    wrap.append(copyButton, number);
    return wrap;
  }

  function createTableRow(contact, query) {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.className = "person";
    appendHighlightedText(nameCell, contact.name, query);

    const unitCell = document.createElement("td");
    unitCell.append(createUnitBadge(contact.unit, query));

    const titleCell = document.createElement("td");
    titleCell.className = "job";
    appendHighlightedText(titleCell, contact.title, query);

    const phoneCell = document.createElement("td");
    phoneCell.className = "phone-cell";
    phoneCell.append(createPhone(contact.phone));

    row.append(nameCell, unitCell, titleCell, phoneCell);
    return row;
  }

  function createContactCard(contact, query) {
    const card = document.createElement("article");
    card.className = "contact-card";

    const top = document.createElement("div");
    top.className = "contact-card-top";

    const main = document.createElement("div");
    main.className = "contact-card-main";

    const name = document.createElement("div");
    name.className = "person";
    appendHighlightedText(
      name,
      contact.name || contact.title || "شماره داخلی",
      query
    );
    main.append(name);

    if (contact.name && contact.title) {
      const title = document.createElement("div");
      title.className = "job";
      appendHighlightedText(title, contact.title, query);
      main.append(title);
    }

    top.append(main, createPhone(contact.phone));

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.append(createUnitBadge(contact.unit, query));

    card.append(top, meta);
    return card;
  }

  function getFilteredContacts() {
    const query = normalize(elements.searchInput.value);
    const selectedUnit = elements.unitFilter.value;

    return CONTACTS.filter((contact) => {
      const searchable = normalize(
        [contact.name, contact.unit, contact.title, contact.phone].join(" ")
      );

      return (!query || searchable.includes(query))
        && (!selectedUnit || contact.unit === selectedUnit);
    });
  }

  function announceResults(message) {
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => {
      elements.resultsStatus.textContent = message;
    }, 180);
  }

  function render() {
    const contacts = getFilteredContacts();
    const query = elements.searchInput.value.trim();
    const noResults = contacts.length === 0;
    const resultMessage = `${formatCount(contacts.length)} مورد از ${formatCount(CONTACTS.length)} ردیف نمایش داده می‌شود.`;

    const tableFragment = document.createDocumentFragment();
    const mobileFragment = document.createDocumentFragment();

    contacts.forEach((contact) => {
      tableFragment.append(createTableRow(contact, query));
      mobileFragment.append(createContactCard(contact, query));
    });

    elements.tbody.replaceChildren(tableFragment);
    elements.mobileList.replaceChildren(mobileFragment);
    elements.resultCount.textContent = resultMessage;
    elements.clearSearch.hidden = elements.searchInput.value.length === 0;
    elements.table.hidden = noResults;
    elements.mobileList.hidden = noResults;
    elements.emptyDesktop.hidden = !noResults;
    elements.emptyMobile.hidden = !noResults;
    lastRenderedCount = contacts.length;
    announceResults(resultMessage);
  }

  function populateUnits() {
    const units = [...new Set(
      CONTACTS.map((contact) => contact.unit).filter(Boolean)
    )].sort((first, second) => first.localeCompare(second, "fa"));

    const fragment = document.createDocumentFragment();
    units.forEach((unit) => {
      const option = document.createElement("option");
      option.value = unit;
      option.textContent = unit;
      fragment.append(option);
    });

    elements.unitFilter.append(fragment);
    elements.totalContacts.textContent = formatCount(CONTACTS.length);
    elements.totalUnits.textContent = formatCount(units.length);
  }

  function showToast(message, kind = "success") {
    window.clearTimeout(toastTimer);
    elements.toast.classList.remove("show");
    elements.toast.textContent = "";
    elements.toast.dataset.kind = kind;

    window.requestAnimationFrame(() => {
      elements.toast.textContent = message;
      elements.toast.classList.add("show");
    });

    toastTimer = window.setTimeout(() => {
      elements.toast.classList.remove("show");
    }, 3200);
  }

  function copyWithFallback(value) {
    const textarea = document.createElement("textarea");
    const previousFocus = document.activeElement;

    textarea.value = value;
    textarea.readOnly = true;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    const copied = document.execCommand("copy");
    textarea.remove();

    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus();
    }

    if (!copied) {
      throw new Error("Copy command failed");
    }
  }

  async function copyPhone(phone) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(phone);
      } else {
        copyWithFallback(phone);
      }
      showToast(`شماره داخلی ${phone} کپی شد.`);
    } catch {
      showToast("کپی شماره انجام نشد؛ شماره را به‌صورت دستی انتخاب کنید.", "error");
    }
  }

  function resetFilters({ focusSearch = true } = {}) {
    elements.searchInput.value = "";
    elements.unitFilter.value = "";
    render();

    if (focusSearch) {
      elements.searchInput.focus();
    }
  }

  function updatePrintMetadata() {
    const date = new Intl.DateTimeFormat("fa-IR", {
      dateStyle: "long"
    }).format(new Date());

    elements.printMeta.textContent =
      `تاریخ چاپ: ${date} — تعداد ردیف‌های چاپ‌شده: ${formatCount(lastRenderedCount)}`;
  }

  document.addEventListener("click", (event) => {
    const copyButton = event.target.closest(".copy");
    if (copyButton) {
      copyPhone(copyButton.dataset.phone);
    }
  });

  elements.searchInput.addEventListener("input", render);
  elements.unitFilter.addEventListener("change", render);

  elements.clearSearch.addEventListener("click", () => {
    elements.searchInput.value = "";
    render();
    elements.searchInput.focus();
  });

  elements.resetButton.addEventListener("click", () => {
    resetFilters();
  });

  elements.printButton.addEventListener("click", () => {
    updatePrintMetadata();
    window.print();
  });

  window.addEventListener("beforeprint", updatePrintMetadata);

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase("en") === "k") {
      event.preventDefault();
      elements.searchInput.focus();
      elements.searchInput.select();
    }

    if (event.key === "Escape" && document.activeElement === elements.searchInput) {
      elements.searchInput.value = "";
      render();
    }
  });

  populateUnits();
  updatePrintMetadata();
  render();
})();
