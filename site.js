/* Shows one page at a time, fills in the form links, and handles dates.
   Without JavaScript every page is still readable, one after another. */
(function () {
  const root = document.documentElement;
  const settings = window.SITE_SETTINGS || {};
  const main = document.getElementById('main');
  const nav = document.getElementById('site-nav');
  const menuButton = document.querySelector('.menu-button');
  const pages = [...document.querySelectorAll('.page')];
  root.classList.add('js');

  // Form links
  document.querySelectorAll('[data-form]').forEach((slot) => {
    const url = settings[slot.dataset.form];
    if (!/^https:\/\//.test(url || '')) return;
    const link = document.createElement('a');
    link.className = 'button';
    link.href = url;
    link.textContent = slot.dataset.label;
    slot.replaceChildren(link);
    if (slot.dataset.form === 'FEEDBACK_FORM') document.getElementById('feedback').hidden = false;
  });

  // Dates: today is worked out in the school's time zone (YYYY-MM-DD)
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

  const homeDates = document.getElementById('home-dates');
  document.querySelectorAll('#all-dates > li').forEach((event) => {
    if (event.dataset.day < today) {
      event.classList.add('past');
      const tag = document.createElement('p');
      tag.className = 'past-tag';
      tag.textContent = 'Past';
      event.append(tag);
      return;
    }
    if (homeDates.children.length < 2) homeDates.append(event.cloneNode(true));
  });
  document.querySelector('.none-left').hidden = homeDates.children.length > 0;

  // Menu and pages
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }
  menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));

  function show(moveFocus) {
    const id = location.hash.slice(1);
    if (id === 'main') return; // the skip link
    const page = document.getElementById('page-' + id) || pages[0];
    pages.forEach((p) => { p.hidden = p !== page; });
    nav.querySelectorAll('a').forEach((a) => {
      if ('page-' + a.hash.slice(1) === page.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = page.dataset.title + ' · Bear Hill PTO (draft, version 2)';
    setMenu(false);
    if (moveFocus) { main.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }
  window.addEventListener('hashchange', () => show(true));
  show(false);
})();
