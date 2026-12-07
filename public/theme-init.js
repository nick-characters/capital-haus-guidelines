// Sets the saved light or dark theme before the page draws, so there is no flash. Kept as a file (not inline) so the
// content security policy can forbid inline scripts.
try {
  document.documentElement.dataset.chTheme = localStorage.getItem('ch-theme') === 'dark' ? 'dark' : 'light';
} catch (e) {
  document.documentElement.dataset.chTheme = 'light';
}
