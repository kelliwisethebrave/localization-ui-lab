import { useId, useState } from "react";
import "./LanguageSelector.css";

function LanguageSelector() {
  const languageId = useId();
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const languages = [
    { code: "en", name: "English" },
    { code: "fr", name: "Français" },
    { code: "es", name: "Español" },
    { code: "de", name: "Deutsch" },
  ];

  return (
    <>
      <p id={languageId}>Select language</p>
      <div className="languageButtons" role="group" aria-labelledby={languageId}>
        {languages.map((language) => (
          <button
            aria-pressed={selectedLanguage === language.code} //for screen readers
            key={language.code}
            lang={language.code}
            type="button"
            onClick={() => setSelectedLanguage(language.code)}
            className={`languageButton ${selectedLanguage === language.code ? "activeLanguage" : ""}`}
          >
            {language.name}
          </button>
        ))}
      </div>

      {/*<p>{translations[language].greeting}</p>*/}
      <p>Selected language: {selectedLanguage}</p>
    </>
  );
}

export default LanguageSelector;
