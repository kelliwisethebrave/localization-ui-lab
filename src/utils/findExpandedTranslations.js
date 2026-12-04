export function findExpandedTranslations(source, target, threshold = 1.5) {
  const sourceKeys = Object.keys(source);

  const filtered = sourceKeys.filter((key) => {
    const targetText = target[key];
    const sourceText = source[key];

    return (
      typeof sourceText === "string" &&
      typeof targetText === "string" &&
      sourceText.length > 0 &&
      targetText.length > sourceText.length * threshold
    );
  });
  
  return filtered;
}

const en = {
  title: "Settings",
  save: "Save",
  cancel: "Cancel",
};

const de = {
  title: "Einstellungen",
  save: "Speichern",
  cancel: "Abbrechen",
};

console.log(findExpandedTranslations(en, de, 1.5));
