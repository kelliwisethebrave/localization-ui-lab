import SettingsCard from "./SettingsCard";

export default {
  title: "Localization/SettingsCard",
  component: SettingsCard,
  tags: ["autodocs"],
  parameters: {
    controls: {
      expanded: true,
    },
    docs: {
      description: {
        component:
          "The SettingsCard component presents a reusable interface for managing language preferences. It accepts localized headings, descriptions, and action labels through props. The responsive layout accommodates text expansion and wrapping, positioning the action button on a separate row on narrow screens and to the right of the text on wider screens.",
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "Localized heading for the settings card.",
      table: {
        type: { summary: "string" },
      },
    },
    description: {
      control: "text",
      description:
        "Localized supporting text. Should accommodate multiline translations.",
      table: {
        type: { summary: "string" },
      },
    },
    buttonLabel: {
      control: "text",
      description:
        "Localized action label. Avoid assuming a fixed text length.",
      table: {
        type: { summary: "string" },
      },
    },
  },
};

export const English = {
  args: {
    title: "Language settings",
    description: "Manage your preferred display language.",
    buttonLabel: "Save changes",
  },
};

export const French = {
  args: {
    title: "Paramètres de langue",
    description: "Gérez votre langue d’affichage préférée.",
    buttonLabel: "Enregistrer les modifications",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This French variation demonstrates text expansion in multilingual UI layouts, particularly in the action button. The French button label contains more than twice as many characters as its English equivalent. Developers should verify text wrapping, overflow, and responsive button positioning across viewport sizes.",
      },
    },
  },
};

export const German = {
  args: {
    title: "Spracheinstellungen",
    description: "Verwalten Sie Ihre bevorzugte Anzeigesprache.",
    buttonLabel: "Änderungen speichern",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This German variation demonstrates text expansion in multilingual UI layouts. The German button label contains approximately 67% more characters than its English equivalent. Developers should verify text wrapping, overflow, and responsive button positioning across viewport sizes.",
      },
    },
  },
};

export const ExtremeExpansion = {
  args: {
    title: "Language and regional display preferences",
    description:
      "Manage your preferred display language and regional formatting preferences for all available application features.",
    buttonLabel: "Save all language preference changes",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This German variation stress-tests the layout with a long, unbroken compound word. Developers should verify that long strings wrap appropriately without causing horizontal overflow, clipping, or unintended changes to the component layout.",
      },
    },
  },
};

export const LongUnbrokenText = {
  args: {
    title: "Spracheinstellungen",
    description:
      "BenutzeroberflächenspracheinstellungenStandardkonfigurationsverwaltung",
    buttonLabel: "Alle Spracheinstellungen speichern",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This synthetic stress test uses an unusually long, unbroken German compound word to expose intrinsic sizing and text wrapping issues. Developers should verify that the content wraps without causing horizontal overflow, particularly near responsive breakpoints.",
      },
    },
  },
};
