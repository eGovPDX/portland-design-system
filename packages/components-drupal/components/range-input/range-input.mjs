/** @type {DrupalBehavior} */
Drupal.behaviors["@cityofportland/components-drupal/range-input"] = {
  attach: (context) => {
    const selector = ".control:has(> .range-input__value)";
    const wrappers = [
      ...(context instanceof Element && context.matches(selector)
        ? [context]
        : []),
      ...context.querySelectorAll(selector),
    ];

    once("@cityofportland/components-drupal/range-input", wrappers).forEach(
      (wrapper) => {
        const input = wrapper.querySelector('input[type="range"]');
        const output = wrapper.querySelector("[data-range-value]");

        if (!(input instanceof HTMLInputElement) || !output) {
          console.error("Range input is missing its input or value display.");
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
