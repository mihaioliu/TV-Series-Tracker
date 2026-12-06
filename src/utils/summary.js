export function summaryToText(summary = '') {
  const document = new DOMParser().parseFromString(summary, 'text/html');
  document.querySelectorAll('script, style').forEach((element) => element.remove());
  return (document.body.textContent || '').replace(/\s+/g, ' ').trim();
}
