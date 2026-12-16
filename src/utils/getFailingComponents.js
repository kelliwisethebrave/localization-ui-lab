export function getFailingComponents(results) {
  const filtered = results.filter((result) => {
    return typeof result.violations === "number" && result.violations > 0;
  });

  const componentNames = filtered.map((component) => {
    return component.component;
  });
  return componentNames;
}

export function getFailingComponentsMethod(results) {
  return results
    .filter(
      (result) =>
        typeof result.violations === "number" && result.violations > 0,
    )
    .map((result) => result.component);
}

const auditResults = [
  { component: "LanguageSwitcher", violations: 0 },
  { component: "LanguageSelector", violations: 0 },
  { component: "LanguageDropdown", violations: 1 },
  { component: "SettingsCard", violations: 2 },
];

console.log(getFailingComponents(auditResults));
console.log(getFailingComponentsMethod(auditResults));
