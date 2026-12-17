/** @type {DrupalBehavior} */
Drupal.behaviors["@cityofportland/components-drupal/range-input"] = {
  attach: (context) => {
    const selector = 'input[type="range"][data-range-value-target]';
    const inputs = [
      ...(context instanceof Element && context.matches(selector)
        ? [context]
        : []),
      ...context.querySelectorAll(selector),
    ];

    once("@cityofportland/components-drupal/range-input", inputs).forEach(
      (input) => {
        if (!(input instanceof HTMLInputElement)) {
          console.error("Range value target is not attached to an input.");
          return;
        }

        const targetId = input.dataset.rangeValueTarget;
        if (!targetId) {
          console.error("Range input is missing its value display ID.");
          return;
        }

        const display = input.ownerDocument.getElementById(targetId);
        const output = display?.querySelector("[data-range-value]");

        if (!output) {
          console.error("Range input is missing its value display target.");
          return;
        }

        const updateValue = () => {
          output.textContent = input.value;
        };

        updateValue();
        input.addEventListener("input", updateValue);
        input.addEventListener("change", updateValue);
        input.form?.addEventListener("reset", () => setTimeout(updateValue, 0));
      }
    );
  },
};
