import { claim, docOf, select, winOf } from './_util.js';

/**
 * Un-hides the copy button of every `.sg-code` and wires it: copies the plain text, shows "Copied" for two
 * seconds and announces it in the block's role="status" region. If the clipboard is blocked it selects the code
 * and shows "Select and copy". Safe to call more than once.
 */
export function init(root: ParentNode = document): void {
  for (const box of select<HTMLElement>(root, '.sg-code')) {
    const btn = box.querySelector<HTMLButtonElement>('.sg-copy');
    const code = box.querySelector('code');
    const label = btn?.querySelector('span');
    const status = box.querySelector('.cb-status');
    if (!btn || !code || !label || !claim(box, 'code-copy')) continue;

    const idle = label.textContent ?? 'Copy';
    const copied = box.dataset.copiedLabel ?? 'Copied';
    const failed = box.dataset.failedLabel ?? 'Select and copy';
    const message = box.dataset.copiedMessage ?? 'Code copied to clipboard';
    const win = winOf(box);
    let timer: ReturnType<typeof setTimeout> | undefined;

    const reset = () => {
      label.textContent = idle;
      if (status) status.textContent = '';
    };
    const show = (text: string, announce: string) => {
      label.textContent = text;
      if (status) status.textContent = announce;
      clearTimeout(timer);
      timer = setTimeout(reset, 2000);
    };
    const selectCode = () => {
      const doc = docOf(box);
      const sel = win?.getSelection?.();
      if (!sel) return;
      const range = doc.createRange();
      range.selectNodeContents(code);
      sel.removeAllRanges();
      sel.addRange(range);
    };

    btn.hidden = false;
    btn.addEventListener('click', () => {
      const text = code.textContent ?? '';
      const clipboard = win?.navigator?.clipboard;
      if (!clipboard) {
        selectCode();
        show(failed, failed);
        return;
      }
      clipboard.writeText(text).then(
        () => show(copied, message),
        () => {
          selectCode();
          show(failed, failed);
        },
      );
    });
  }
}
