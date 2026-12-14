import LanguageSelector from "./components/LanguageSelector";
import LanguageSwitcher from "./components/LanguageSwitcher";
import SettingsCard from "./components/SettingsCard";
import LanguageDropdown from "./components/LanguageDropdown";
import "./App.css";
import { Languages } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";


function App() {
  const translations = {
    en: {
      title: "Language settings",
      description: "Manage your preferred display language.",
      save: "Save changes",
    },
    de: {
      title: "Spracheinstellungen",
      description: "Verwalten Sie Ihre bevorzugte Anzeigesprache.",
      save: "Änderungen speichern",
    },
  };
  return (
    <main className="lab-container">
      <header className="lab-header">
        <div className="lab-title">
          <Languages size={32} className="lab-icon" aria-hidden="true" />
          <h1>Localization UI Lab</h1>
        </div>
        <p>
          A playground for internationalized UI components, responsive layouts,
          and localization engineering.
        </p>
      </header>

      <div className="lab-grid">
        <section className="demo-panel">
          <h2>Language Switcher</h2>
          <p className="demo-description">Dynamic localized content</p>
          <div className="demo-preview">
            <LanguageSwitcher />
          </div>
        </section>

        <section className="demo-panel">
          <h2>Language Selector</h2>
          <p className="demo-description">Reusable language selection</p>
          <div className="demo-preview">
            <LanguageSelector />
          </div>
        </section>
                <section className="demo-panel">
          <h2>Language Selector Dropdown</h2>
          <p className="demo-description">Reusable language selection</p>
          <div className="demo-preview">
            <LanguageDropdown />
          </div>
        </section>

        <section className="demo-panel demo-panel-wide">
          <h2>Multilingual Layouts</h2>
          <p className="demo-description">
            Comparing text expansion across languages
          </p>

          <div className="language-example" lang="en">
            <h3>English (EN)</h3>
            <SettingsCard
              title={translations.en.title}
              description={translations.en.description}
              buttonLabel={translations.en.save}
            />
          </div>

          <div className="language-example" lang="de">
            <h3>Deutsch (DE)</h3>
            <SettingsCard
              title={translations.de.title}
              description={translations.de.description}
              buttonLabel={translations.de.save}
            />
          </div>
        </section>
      </div>
      <Analytics />
    </main>
  );
}

export default App;
