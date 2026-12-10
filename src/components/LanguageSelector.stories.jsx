import LanguageSelector from "./LanguageSelector";
import { expect } from "storybook/test";

export default {
  title: "Localization/LanguageSelector",
  component: LanguageSelector,
  tags: ["autodocs"],
};

export const Default = {};

export const MultipleInstances = {
  render: () => (
    <>
      <LanguageSelector />
      <LanguageSelector />
    </>
  ),
};

export const LanguageSelectionInteraction = {
  play: async ({ canvas, userEvent }) => {
    // assert initial English content

    const languageSetEn = canvas.getByText("Selected language: en");
    await expect(languageSetEn).toBeInTheDocument();
    const buttonEn = canvas.getByRole("button", { name: /English/i });
    await expect(buttonEn).toHaveAttribute("aria-pressed", "true");

    // clicking Français changes the selected language to French

    await userEvent.click(
      canvas.getByRole("button", { name: /Français/i }),
    );

    // The selected language changes to French
    const languageSetFr = canvas.getByText("Selected language: fr");
    await expect(languageSetFr).toBeInTheDocument();

    await expect(
      canvas.queryByText("Selected language: en"),
    ).not.toBeInTheDocument();

    // French is pressed
    const buttonFr = canvas.getByRole("button", { name: /Français/i });
    await expect(buttonFr).toHaveAttribute("aria-pressed", "true");

    // English is no longer pressed
    await expect(buttonEn).toHaveAttribute("aria-pressed", "false");
  },
};
