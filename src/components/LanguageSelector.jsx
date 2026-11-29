import { useState } from "react";
import "./LanguageSelector.css";

function LanguageSelector() {
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const languages = [
    { code: "en", name: "English" },
    { code: "fr", name: "Français" },
    { code: "es", name: "Español" },
    { code: "de", name: "Deutsch" },
  ];

  return (
    <>
      <p>Select language</p>
      <div className="languageButtons">
        {languages.map((language) => (
          <button
            aria-pressed={ selectedLanguage === language.code } //for screen readers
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
