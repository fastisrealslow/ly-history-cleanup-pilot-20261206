async function refresh() {
  const response = await fetch('dashboard.json', {cache: 'no-store'});
  if (!response.ok) return;
  const data = await response.json();
  for (const key of ['version', 'published', 'peers']) {
    document.getElementById(key).textContent = data[key];
  }
}
refresh().catch(console.error);
setInterval(() => refresh().catch(console.error), 5000);
