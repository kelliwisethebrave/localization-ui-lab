import LanguageSelector from "./components/LanguageSelector";
import LanguageSwitcher from "./components/LanguageSwitcher";
import SettingsCard from "./components/SettingsCard";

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
    <main>
      <LanguageSwitcher />
      <LanguageSelector />
      <SettingsCard
        title={translations.en.title}
        description={translations.en.description}
        buttonLabel={translations.en.save}
      />
      <SettingsCard
        title={translations.de.title}
        description={translations.de.description}
        buttonLabel={translations.de.save}
      />
    </main>
  );
}

export default App;
