/**
 * Small-screen menu button: progressive enhancement for `<Menu>`.
 *
 * Sets `data-enhanced` on each `.sg-nav` (the CSS only hides the list behind the button once it is
 * present, so the nav stays usable without JS), toggles `aria-expanded` / `data-open`, and closes on
 * Escape with focus returned to the button. Safe to call more than once.
 */
export function init(root: ParentNode = document): void {
  for (const nav of root.querySelectorAll<HTMLElement>('.sg-nav')) {
    if (nav.hasAttribute('data-enhanced')) continue;
    const button = nav.querySelector<HTMLButtonElement>('.sg-menu-btn');
    if (!button) continue;

    const setOpen = (open: boolean): void => {
      button.setAttribute('aria-expanded', String(open));
      nav.setAttribute('data-open', String(open));
    };

    nav.setAttribute('data-enhanced', '');
    setOpen(false);

    button.addEventListener('click', () => {
      setOpen(button.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        button.focus();
      }
    });
  }
}
