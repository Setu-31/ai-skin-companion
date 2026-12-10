
const form = document.getElementById("skinForm");
const results = document.getElementById("results");

const skinAdvice = {
  Oily: "A lightweight, non-comedogenic moisturiser may feel comfortable.",
  Dry: "Consider a gentle cleanser and a richer moisturiser.",
  Combination: "You may prefer different moisturiser amounts in different areas.",
  Sensitive: "Keep your routine simple and consider fragrance-free products.",
  Normal: "Focus on gentle cleansing, moisturising and daily sunscreen.",
  Unsure: "Start with gentle basics and observe how your skin responds."
};

const concernAdvice = {
  "Acne and breakouts":
    "Avoid harsh scrubbing. Choose non-comedogenic products where possible.",
  Dryness:
    "Avoid very hot water and consider fragrance-free moisturising products.",
  "Dark spots":
    "Daily broad-spectrum sunscreen is an important part of skin care.",
  "Uneven skin tone":
    "Use sunscreen consistently and avoid introducing multiple active ingredients at once.",
  "Basic skincare":
    "A consistent basic routine is a good starting point."
};

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const data = new FormData(form);

  const skinType = data.get("skinType");
  const concern = data.get("concern");
  const routine = data.get("routine");

  if (!skinAdvice[skinType] || !concernAdvice[concern]) {
    alert("Please answer all questions.");
    return;
  }

  document.getElementById("summary").textContent =
    skinAdvice[skinType] + " " + concernAdvice[concern];

  const morningSteps = [
    "Cleanse gently, or rinse with water if needed.",
    "Apply a suitable moisturiser.",
    "Apply broad-spectrum SPF 30 or higher sunscreen."
  ];

  const eveningSteps = [
    "Gently cleanse your face.",
    "Apply moisturiser."
  ];

  if (routine === "Extended") {
    eveningSteps.push(
      "Optional: Continue a previously tolerated skincare product according to its label."
    );
  }

  displaySteps("morning", morningSteps);
  displaySteps("evening", eveningSteps);

  results.hidden = false;
  results.scrollIntoView({ behavior: "smooth" });
});

function displaySteps(elementId, steps) {
  const list = document.getElementById(elementId);
  list.replaceChildren();

  steps.forEach(function(step) {
    const item = document.createElement("li");
    item.textContent = step;
    list.appendChild(item);
  });
}

document.getElementById("restart").addEventListener("click", function() {
  form.reset();
  results.hidden = true;
  form.scrollIntoView({ behavior: "smooth" });
});
