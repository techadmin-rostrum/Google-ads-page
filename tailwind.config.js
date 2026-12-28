/** @type {import('tailwindcss').Config} */
export default {
  // Scope every Tailwind utility under the ReactPress #root container.
  // This turns `.mb-4` into `#root .mb-4`, giving all utilities ID-level
  // specificity so the surrounding WordPress theme's element styles
  // (fonts, margins, etc.) can't override the app's design.
  important: "#root",
};
