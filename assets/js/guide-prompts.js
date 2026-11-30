const english = document.documentElement.lang === "en";
for (const box of document.querySelectorAll('.prompt')) {
  if (!navigator.clipboard?.writeText) continue;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy';
  button.textContent = english ? 'Copy prompt for Codex' : '复制给 Codex';
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(box.querySelector('p').textContent.trim());
      button.textContent = english ? 'Copied' : '已复制';
    } catch {
      button.textContent = english ? 'Select and copy the prompt above' : '请选中上方文字复制';
    }
  });
  box.append(button);
}
