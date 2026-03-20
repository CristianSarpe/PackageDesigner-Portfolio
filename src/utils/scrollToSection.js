export const NAVBAR_OFFSET_PX = 84;

export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET_PX;
  window.scrollTo({ top: y, behavior: 'smooth' });
}

