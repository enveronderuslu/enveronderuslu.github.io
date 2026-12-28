async function loadIncludes() {
  const targets = document.querySelectorAll('[data-include]');

  await Promise.all(Array.from(targets, async (element) => {
    const path = element.dataset.include;
    try {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      element.innerHTML = await response.text();
    } catch (error) {
      console.error(`Include failed: ${path}`, error);
    }
  }));

  document.dispatchEvent(new CustomEvent('includes:loaded'));
}

loadIncludes();