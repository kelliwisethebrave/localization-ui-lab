import { useId, useState } from "react";
import "./LanguageDropdown.css";

  const languages = [
    { code: "en", name: "English" },
    { code: "fr", name: "Français" },
    { code: "es", name: "Español" },
    { code: "de", name: "Deutsch" },
  ];

function LanguageDropdown() {
  const languageId = useId();
  const [selectedLanguage, setSelectedLanguage] = useState("en");


  return (
    <div className="languageDropdown">
      <label htmlFor={languageId}>Select language</label>

      <select
        value={selectedLanguage}
        id={languageId}
        onChange={(e) => setSelectedLanguage(e.target.value)}
      >
        {languages.map((language) => (
          <option
            key={language.code}
            value={language.code}
            lang={language.code}
          >
            {language.name}
          </option>
        ))}
      </select>

      <p>Selected language: {selectedLanguage}</p>
    </div>
  );
}

export default LanguageDropdown;
