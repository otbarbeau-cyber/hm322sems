// main.js
// Shared JavaScript for the SEMS site.

// =====================
// Dashboard demo logic
// =====================
(function () {
    // Only run this if we are on a page that actually has the dashboard elements
    const buttons = document.querySelectorAll(".dash-btn");
    const barsContainer = document.getElementById("bars");
    const dashTitle = document.getElementById("dash-title");
    const dashSummary = document.getElementById("dash-summary");

    if (!buttons.length || !barsContainer || !dashTitle || !dashSummary) {
        // Not the dashboard page; nothing to do.
        return;
    }

    // Sample data for three properties (100% = last year's usage)
    const sampleData = {
        hawaiian: {
            title: "Hilton Hawaiian Village – 12-Month Energy Trend",
            summary:
                "Hawaiian Village has achieved 14% electricity savings, 11% gas savings, and 9% water savings compared to last year.",
            series: [
                { label: "Electricity (kWh)", value: 86 }, // 14% savings
                { label: "Gas (therms)", value: 89 },      // 11% savings
                { label: "Water (m³)", value: 91 }        // 9% savings
            ]
        },
        waldorf: {
            title: "Waldorf Astoria NYC – 12-Month Energy Trend",
            summary:
                "Waldorf Astoria NYC has realized 12% electricity savings, 8% gas savings, and 7% water savings versus last year.",
            series: [
                { label: "Electricity (kWh)", value: 88 },
                { label: "Gas (therms)", value: 92 },
                { label: "Water (m³)", value: 93 }
            ]
        },
        resort: {
            title: "Desert Resort & Spa – 12-Month Energy Trend",
            summary:
                "Desert Resort & Spa focuses on water: 10% water reduction plus 8% electricity savings and 6% gas savings.",
            series: [
                { label: "Electricity (kWh)", value: 92 },
                { label: "Gas (therms)", value: 94 },
                { label: "Water (m³)", value: 90 }
            ]
        }
    };

    function renderChart(key) {
        const data = sampleData[key];
        if (!data) return;

        dashTitle.textContent = data.title;
        dashSummary.textContent = data.summary;
        barsContainer.innerHTML = "";

        data.series.forEach(item => {
            // Row wrapper
            const row = document.createElement("div");
            row.style.display = "flex";
            row.style.alignItems = "center";
            row.style.gap = "0.6rem";
            row.style.marginBottom = "0.35rem";

            // Label
            const label = document.createElement("div");
            label.style.width = "140px";
            label.style.fontSize = "0.85rem";
            label.textContent = item.label;

            // Track
            const track = document.createElement("div");
            track.style.flex = "1";
            track.style.height = "14px";
            track.style.backgroundColor = "#eef2f8";
            track.style.borderRadius = "999px";
            track.style.overflow = "hidden";

            // Fill
            const fill = document.createElement("div");
            fill.style.height = "100%";
            fill.style.width = item.value + "%";
            fill.style.background =
                "linear-gradient(90deg, #008f6b, #004f9f)";
            track.appendChild(fill);

            // Value
            const value = document.createElement("div");
            value.style.width = "60px";
            value.style.fontSize = "0.85rem";
            value.textContent = item.value + "%";

            row.appendChild(label);
            row.appendChild(track);
            row.appendChild(value);
            barsContainer.appendChild(row);
        });
    }

    // Set up click handlers
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const key = btn.dataset.property;
            renderChart(key);
        });
    });

    // Default selection: first button if present
    if (buttons[0]) {
        buttons[0].classList.add("active");
        renderChart(buttons[0].dataset.property);
    }
})();
