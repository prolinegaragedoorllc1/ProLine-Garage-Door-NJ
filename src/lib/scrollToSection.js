// Smooth in-page navigation that accounts for the sticky header height.
export function scrollToId(id) {
  if (typeof window === 'undefined') return;
  const el = document.getElementById(id);
  if (!el) return;

  const sticky = document.getElementById('home-sticky-top');
  const offset = sticky ? sticky.getBoundingClientRect().height + 8 : 0;
  const top = window.scrollY + el.getBoundingClientRect().top - offset;

  window.scrollTo({ top: top < 0 ? 0 : top, behavior: 'smooth' });
}

export function scrollToTop() {
  if (typeof window === 'undefined') return;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}