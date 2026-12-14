import LanguageDropdown from "./LanguageDropdown";
import { expect } from "storybook/test";

export default {
  title: "Localization/LanguageDropdown",
  component: LanguageDropdown,
  tags: ["autodocs"],
};

export const Default = {};

export const MultipleInstances = {
  render: () => (
    <>
      <LanguageDropdown />
      <LanguageDropdown />
    </>
  ),
};

export const LanguageSelectionInteraction = {
  play: async ({ canvas, userEvent }) => {
    // locate dropdown, assert EN selected
    const languageDropdown = canvas.getByRole("combobox", {
      name: /select language/i,
    });

    await expect(languageDropdown).toHaveValue("en");
    // assert initial English content

    const languageSetEn = canvas.getByText("Selected language: en");
    await expect(languageSetEn).toBeInTheDocument();

    await expect(languageDropdown).toHaveDisplayValue("English");

    // selecting Français changes the selected language to French

    await userEvent.selectOptions(languageDropdown, "fr");

    // The selected language changes to French

    await expect(languageDropdown).toHaveValue("fr");
    await expect(languageDropdown).toHaveDisplayValue("Français");

    const languageSetFr = canvas.getByText("Selected language: fr");
    await expect(languageSetFr).toBeInTheDocument();

    await expect(
      canvas.queryByText("Selected language: en"),
    ).not.toBeInTheDocument();

    // Select English again

    await userEvent.selectOptions(languageDropdown, "en");
    await expect(languageDropdown).toHaveValue("en");
    await expect(canvas.getByText("Selected language: en")).toBeInTheDocument();

    await expect(languageDropdown).toHaveDisplayValue("English");
    await expect(
      canvas.queryByText("Selected language: fr"),
    ).not.toBeInTheDocument();
  },
};
