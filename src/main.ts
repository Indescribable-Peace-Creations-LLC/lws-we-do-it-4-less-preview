import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-600.css";
import "@fontsource/source-sans-3/latin-700.css";
import "./styles.css";

const menuToggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const siteMenu = document.querySelector<HTMLElement>("#site-menu");
const skipLink = document.querySelector<HTMLAnchorElement>(".skip-link");
const mainContent = document.querySelector<HTMLElement>("#main-content");
const form = document.querySelector<HTMLFormElement>("#estimate-form");
const successPanel = document.querySelector<HTMLElement>("#form-success");
const successCopy = document.querySelector<HTMLElement>("#success-copy");
const successHeading = document.querySelector<HTMLElement>("#success-heading");
const resetButton = document.querySelector<HTMLButtonElement>("#reset-form");
const errorSummary = document.querySelector<HTMLElement>("#form-errors");
const errorList = document.querySelector<HTMLElement>("#form-errors-list");

const PROJECT_TYPES = new Set([
  "Yard Cleanup & Overgrowth Clearing",
  "Mulch Installation",
  "Gravel Work & Outdoor Refresh",
  "More than one of these",
]);

const FIELD_IDS: Record<FieldName, string> = {
  name: "name",
  phone: "phone",
  projectType: "project-type",
  yardDetails: "yard-details",
};

const FIELD_LABELS: Record<FieldName, string> = {
  name: "Name",
  phone: "Phone",
  projectType: "Project type",
  yardDetails: "Yard details",
};

type FieldName = "name" | "phone" | "projectType" | "yardDetails";

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function normalizePhone(value: string): string {
  const digits = digitsOnly(value);
  if (digits.length === 11 && digits.startsWith("1")) {
    return digits.slice(1);
  }
  return digits;
}

function setMenuOpen(open: boolean): void {
  if (!menuToggle || !siteMenu) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  siteMenu.classList.toggle("is-open", open);
}

function fieldError(id: string): HTMLElement | null {
  return document.getElementById(id);
}

function setFieldState(
  control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
  errorId: string,
  message: string | null,
): void {
  const error = fieldError(errorId);
  if (message) {
    control.setAttribute("aria-invalid", "true");
    if (error) {
      error.hidden = false;
      error.textContent = message;
    }
    return;
  }
  control.setAttribute("aria-invalid", "false");
  if (error) {
    error.hidden = true;
    error.textContent = "";
  }
}

function validateField(name: FieldName): string | null {
  if (!form) return "The estimate form is unavailable.";
  const data = new FormData(form);

  if (name === "name") {
    const value = String(data.get("name") ?? "").trim();
    if (!value) return "Enter your name.";
    if (value.length < 2) return "Enter a name with at least 2 characters.";
    return null;
  }

  if (name === "phone") {
    const value = String(data.get("phone") ?? "").trim();
    if (!value) return "Enter a phone number.";
    if (normalizePhone(value).length !== 10) {
      return "Enter a 10-digit phone number, such as (971) 340-3922.";
    }
    return null;
  }

  if (name === "projectType") {
    const value = String(data.get("projectType") ?? "");
    if (!PROJECT_TYPES.has(value)) return "Select a project type.";
    return null;
  }

  const details = String(data.get("yardDetails") ?? "").trim();
  if (!details) return "Describe the yard work you need.";
  if (details.length < 10) return "Add at least 10 characters of yard detail.";
  return null;
}

function controlFor(name: FieldName): HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null {
  if (!form) return null;
  const control = form.elements.namedItem(name);
  if (
    control instanceof HTMLInputElement ||
    control instanceof HTMLSelectElement ||
    control instanceof HTMLTextAreaElement
  ) {
    return control;
  }
  return null;
}

function errorIdFor(name: FieldName): string {
  if (name === "projectType") return "project-type-error";
  if (name === "yardDetails") return "yard-details-error";
  return `${name}-error`;
}

function validateAndShow(name: FieldName): boolean {
  const control = controlFor(name);
  if (!control) return false;
  const message = validateField(name);
  setFieldState(control, errorIdFor(name), message);
  return message === null;
}

function invalidFields(fields: FieldName[]): FieldName[] {
  return fields.filter((name) => validateField(name) !== null);
}

function updateErrorSummary(fields: FieldName[]): void {
  if (!errorSummary || !errorList) return;
  const invalid = invalidFields(fields);
  if (invalid.length === 0) {
    errorSummary.hidden = true;
    errorList.replaceChildren();
    return;
  }

  errorSummary.hidden = false;
  errorList.replaceChildren(
    ...invalid.map((name) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const message = validateField(name) ?? "Review this field and try again.";
      link.href = `#${FIELD_IDS[name]}`;
      link.textContent = `${FIELD_LABELS[name]}: ${message}`;
      item.append(link);
      return item;
    }),
  );
}

function setupFocusScroll(): void {
  document.addEventListener("focusin", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target === document.body || target.id === "main-content" || target.classList.contains("skip-link")) {
      return;
    }
    target.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "instant",
    });
  });
}

function setupSkipLink(): void {
  if (!skipLink || !mainContent) return;

  const focusMain = (): void => {
    mainContent.focus();
  };

  skipLink.addEventListener("click", (event) => {
    event.preventDefault();
    history.replaceState(null, "", "#main-content");
    focusMain();
    mainContent.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  });
}

function setupMenu(): void {
  if (!menuToggle || !siteMenu) return;

  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    setMenuOpen(open);
  });

  siteMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 900px)").matches) {
      setMenuOpen(false);
    }
  });
}

function setupForm(): void {
  if (!form || !successPanel || !successCopy || !successHeading || !resetButton) return;

  const fields: FieldName[] = ["name", "phone", "projectType", "yardDetails"];

  fields.forEach((name) => {
    const control = controlFor(name);
    if (!control) return;

    control.addEventListener("blur", () => {
      if (control.value.trim() !== "" || control.getAttribute("aria-invalid") === "true") {
        validateAndShow(name);
        if (errorSummary && !errorSummary.hidden) updateErrorSummary(fields);
      }
    });

    control.addEventListener("input", () => {
      if (control.getAttribute("aria-invalid") === "true") {
        validateAndShow(name);
        if (errorSummary && !errorSummary.hidden) updateErrorSummary(fields);
      }
    });

    control.addEventListener("change", () => {
      if (control.getAttribute("aria-invalid") === "true" || name === "projectType") {
        validateAndShow(name);
        if (errorSummary && !errorSummary.hidden) updateErrorSummary(fields);
      }
    });
  });

  errorSummary?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLAnchorElement)) return;
    const id = target.getAttribute("href")?.slice(1);
    if (!id) return;
    event.preventDefault();
    document.getElementById(id)?.focus();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const results = fields.map((name) => ({ name, ok: validateAndShow(name) }));
    const firstInvalid = results.find((result) => !result.ok);
    if (firstInvalid) {
      updateErrorSummary(fields);
      errorSummary?.focus({ preventScroll: true });
      errorSummary?.scrollIntoView({
        block: "start",
        behavior: "instant",
      });
      return;
    }

    if (errorSummary) errorSummary.hidden = true;
    errorList?.replaceChildren();

    const data = new FormData(form);
    const projectType = String(data.get("projectType") ?? "");
    const visitorName = String(data.get("name") ?? "").trim();
    const projectLabels: Record<string, string> = {
      "Yard Cleanup & Overgrowth Clearing": "yard cleanup and overgrowth clearing",
      "Mulch Installation": "mulch installation",
      "Gravel Work & Outdoor Refresh": "gravel work and outdoor refresh",
      "More than one of these": "more than one of these",
    };
    const projectLabel = projectLabels[projectType] ?? projectType;
    successCopy.textContent = `${visitorName}, this page saved a ${projectLabel} preview. Nothing was sent.`;
    form.hidden = true;
    successPanel.hidden = false;
    successHeading.focus();
    successPanel.scrollIntoView({
      block: "center",
      behavior: "instant",
    });
  });

  resetButton.addEventListener("click", () => {
    form.reset();
    fields.forEach((name) => {
      const control = controlFor(name);
      if (control) {
        control.removeAttribute("aria-invalid");
        const error = fieldError(errorIdFor(name));
        if (error) {
          error.hidden = true;
          error.textContent = "";
        }
      }
    });
    if (errorSummary) errorSummary.hidden = true;
    errorList?.replaceChildren();
    successPanel.hidden = true;
    form.hidden = false;
    controlFor("name")?.focus();
  });
}

setupSkipLink();
setupFocusScroll();
setupMenu();
setupForm();
