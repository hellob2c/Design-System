/**
 * Enterprise Design System - Resources Page Controller (resources.html)
 */

(function () {
  const api = window.DesignSystemAPI;
  const { toast, copyText, initSharedLayout } = window.DSLayout;

  document.addEventListener('DOMContentLoaded', async () => {
    await initSharedLayout();

    document.getElementById('copyStarterBtn')?.addEventListener('click', () => {
      const text = document.getElementById('starterSnippet')?.textContent || '';
      copyText(text, 'Starter HTML snippet copied!');
    });

    document.getElementById('downloadBundleBtn')?.addEventListener('click', async () => {
      const bundle = await api.getExportBundle();
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'enterprise-design-system-bundle.json';
      a.click();
      URL.revokeObjectURL(url);
      toast('Downloaded Design System JSON bundle!');
    });
  });
})();
