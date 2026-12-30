"use strict";

function calculateSampleSize() {
    const z = Number(document.getElementById("confidence").value);
    const p = Number(document.getElementById("proportion").value) / 100;
    const e = Number(document.getElementById("margin").value) / 100;
    const result = document.getElementById("sampleResult");

    if (!Number.isFinite(z) || z <= 0 || !Number.isFinite(p) || !Number.isFinite(e) || p <= 0 || p >= 1 || e <= 0 || e >= 1) {
        result.textContent = "Please enter valid percentages.";
        return;
    }

    const n = Math.ceil(z * z * p * (1 - p) / (e * e));
    result.textContent = "Required sample size: " + n + " participants\nAssumes simple random sampling and a large population.\nNo adjustment for non-response or design effect.";
}

function calculateStatistics() {
    const raw = document.getElementById("numbers").value.trim();
    const result = document.getElementById("statsResult");
    const parts = raw.split(",").map(x => x.trim());
    const values = parts.map(Number);

    if (!raw || parts.some(x => x === "") || values.some(x => !Number.isFinite(x))) {
        result.textContent = "Please enter valid numbers separated by commas.";
        return;
    }

    const n = values.length;
    const sorted = [...values].sort((a, b) => a - b);
    const mean = values.reduce((a, b) => a + b, 0) / n;
    const median = n % 2 ? sorted[Math.floor(n / 2)] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    const variance = n > 1 ? values.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1) : null;
    const sd = variance === null ? null : Math.sqrt(variance);

    const frequencies = new Map();
    values.forEach(x => {
        frequencies.set(x, (frequencies.get(x) || 0) + 1);
    });

    const highest = Math.max(...frequencies.values());
    const modes = [...frequencies.entries()].filter(x => x[1] === highest).map(x => x[0]);

    result.textContent = [
        "Sample size: " + n,
        "Mean: " + mean.toFixed(2),
        "Median: " + median.toFixed(2),
        "Mode: " + (highest === 1 ? "No repeated mode" : modes.join(", ")),
        "Minimum: " + sorted[0],
        "Maximum: " + sorted[n - 1],
        "Range: " + (sorted[n - 1] - sorted[0]).toFixed(2),
        "Sample variance: " + (variance === null ? "Requires n >= 2" : variance.toFixed(2)),
        "Sample SD: " + (sd === null ? "Requires n >= 2" : sd.toFixed(2))
    ].join("\n");
}

function generatePICO() {
    const population = document.getElementById("population").value.trim();
    const intervention = document.getElementById("intervention").value.trim();
    const comparison = document.getElementById("comparison").value.trim();
    const outcome = document.getElementById("outcome").value.trim();
    const result = document.getElementById("picoResult");

    if (!population || !intervention || !comparison || !outcome) {
        result.textContent = "Please complete all four PICO fields.";
        return;
    }

    result.textContent = "Research Question:\n\nIn " + population + ", what is the effect of " + intervention + " compared with " + comparison + " on " + outcome + "?\n\nP: " + population + "\nI: " + intervention + "\nC: " + comparison + "\nO: " + outcome;
}
