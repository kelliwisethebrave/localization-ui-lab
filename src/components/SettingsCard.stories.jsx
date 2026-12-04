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
