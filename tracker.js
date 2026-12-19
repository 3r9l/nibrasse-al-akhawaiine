fetch("https://soft-bush-343a.badrmoharrm9.workers.dev/", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ page: window.location.href })
}).catch(() => {});
