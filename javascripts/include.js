async function load(selector, url) {
  const target = document.querySelector(selector);

  if (!target) {
    console.warn("No element found");
    return;
  }

  try {
    const res = await fetch(url);

    if (!res.ok) {
      console.error("Could not load");
      return;
    }

    target.innerHTML = await res.text();
  } catch (error) {
    console.error("Fetch failed", error);
  }
}

load("#site-header", "/pages/header.html");
load("#site-footer", "/pages/footer.html");