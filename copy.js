'use strict';
window.copyPromptText = async function (output, toast) {
  const text = output.textContent;
  try {
    if (!navigator.clipboard?.writeText) throw new Error();
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement('textarea');
    input.value = text;
    input.setAttribute('aria-label', '복사용 프롬프트');
    input.style.cssText = 'position:fixed;top:0;left:-10000px';
    document.body.append(input);
    const focus = document.activeElement;
    input.focus();
    input.select();
    let copied = false;
    try { copied = document.execCommand('copy'); }
    catch { /* 수동 복사를 위해 미리보기 텍스트를 선택합니다. */ }
    input.remove();
    if (!copied) {
      const details = output.closest('details');
      if (details) details.open = true;
      output.focus();
      const range = document.createRange();
      range.selectNodeContents(output);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      toast('문장을 선택했어요. Ctrl+C 또는 길게 눌러 복사하세요.');
      return;
    }
    focus?.focus({ preventScroll: true });
  }
  toast('프롬프트를 복사했어요.');
};
