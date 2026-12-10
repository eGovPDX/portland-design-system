/** @type {DrupalBehavior} */
Drupal.behaviors["@cityofportland/components-drupal/checkbox"] = {
  attach: (context) => {
    once(
      "@cityofportland/components-drupal/checkbox",
      context.querySelectorAll('input[type="checkbox"][data-indeterminate="true"]')
    ).forEach((/** @type {HTMLInputElement} */ checkbox) => {
      checkbox.indeterminate = true;
    });
  },
};
