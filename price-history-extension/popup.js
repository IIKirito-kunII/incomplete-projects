let chart = null;
let series = []; // global series array

// Parse date strings to Date objects
function parseDate(str) {
  return new Date(str + "T00:00:00");
}

// Fetch product data from n8n webhook
chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
  const currentUrl = tabs?.[0]?.url || "";

  const amazonMatch = currentUrl.match(/\/dp\/([A-Z0-9]+)/);
  const urlObj = currentUrl ? new URL(currentUrl) : null;
  const pid = urlObj?.searchParams.get("pid");
  const productId = amazonMatch ? amazonMatch[1] : pid ? pid : null;

  document.getElementById("productId").innerText = productId
    ? `Product ID: ${productId}`
    : "Not a product page";

  if (!productId || !currentUrl) return;

  try {
    const res = await fetch("http://localhost:5678/webhook/price-history", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productUrl: currentUrl, productId }),
    });

    const data = await res.json();
    if (!data?.prices) return;

    // populate global series array
    series = data.prices.map((p) => ({
      x: parseDate(p.date),
      y: p.price,
    }));

    createChart(series);
    updateStats(series);
    updateRecommendation(series);
  } catch (err) {
    console.error(err);
    document.getElementById("response").innerText = "Error fetching data";
  }
});

// Chart.js graph
function createChart(seriesToShow) {
  const ctx = document.getElementById("priceChart").getContext("2d");
  const labels = seriesToShow.map((p) => p.x.toISOString().slice(0, 10));
  const values = seriesToShow.map((p) => p.y);

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Price",
          data: values,
          tension: 0.3,
          fill: true,
          backgroundColor: "rgba(111,66,193,0.08)",
          borderColor: "rgba(111,66,193,0.9)",
        },
      ],
    },
    options: {
      responsive: false,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
    },
  });
}

// Update stats
function updateStats(seriesToShow) {
  if (!seriesToShow.length) return;
  const values = seriesToShow.map((s) => s.y);

  document.getElementById("currentPrice").innerText = `Current: ${values.at(
    -1
  )}rs`;
  document.getElementById("lowestPrice").innerText = `Lowest: ${Math.min(
    ...values
  )}rs`;
  document.getElementById("avgPrice").innerText = `Average: ${Math.round(
    values.reduce((a, b) => a + b, 0) / values.length
  )}rs`;
  document.getElementById("highestPrice").innerText = `Highest: ${Math.max(
    ...values
  )}rs`;
}

// Button filtering
const buttons = document.querySelectorAll(".range-btn");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filterRange(btn.dataset.range);
  });
});

// Filter series based on range
function filterRange(range) {
  if (!series.length) return;

  // Use the last date in the dataset as reference
  const lastDate = series[series.length - 1].x;
  let filtered;
  let msRange;

  switch (range) {
    case "1M":
      msRange = 30 * 24 * 60 * 60 * 1000; // 30 days
      break;
    case "6M":
      msRange = 6 * 30 * 24 * 60 * 60 * 1000; // ~6 months
      break;
    case "1Y":
      msRange = 365 * 24 * 60 * 60 * 1000; // 1 year
      break;
    case "ALL":
    default:
      createChart(series);
      updateStats(series);
      return;
  }

  filtered = series.filter((p) => lastDate - p.x <= msRange);

  createChart(filtered);
}

function updateRecommendation(series) {
  if (!series.length) return;

  const values = series.map((s) => s.y);
  const lastPrice = values.at(-1);
  const minPrice = Math.min(...values);

  // Calculate simple trend (slope)
  const slope = (values.at(-1) - values[0]) / values.length;

  let recommendation = "";
  let activeId = "";

  // Compute deviation from historical minimum
  const deviation = (lastPrice - minPrice) / minPrice;

  if (deviation <= 0.05 && slope >= 0) {
    recommendation = "Price is very attractive! Go ahead and buy.";
    activeId = "rec-exactly";
  } else if (deviation <= 0.15 && slope >= 0) {
    recommendation =
      "Price is near historical low. This is a good time to buy.";
    activeId = "rec-indeed";
  } else if (deviation <= 0.25 && slope >= 0) {
    recommendation =
      "Price is slightly higher than usual. Waiting might save you a bit.";
    activeId = "rec-maybe";
  } else {
    recommendation =
      "You should absolutely wait for a price drop. Price seems higher than average.";
    activeId = "rec-nope";
  }

  // Highlight active recommendation
  ["rec-exactly", "rec-indeed", "rec-maybe", "rec-nope"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.opacity = id === activeId ? "1" : "0.5";
  });

  // Set recommendation text
  const textEl = document.getElementById("recommendationText");
  if (textEl) textEl.innerText = recommendation;
}
