import LanguageSwitcher from "./LanguageSwitcher";
import { expect } from "storybook/test";

export default {
  title: "Localization/LanguageSwitcher",
  component: LanguageSwitcher,
  tags: ["autodocs"],
};

export const Default = {};

export const LanguageSwitchInteraction = {
  play: async ({ canvas, userEvent }) => {
    // assert initial English content
    await expect(
      canvas.getByRole("heading", { name: "Welcome" }),
    ).toBeInTheDocument();

    // act: switch to French
    await userEvent.click(
      canvas.getByRole("button", { name: /Switch to French/i }),
    );

    // assert French content
    await expect(
      canvas.getByRole("heading", { name: "Bienvenue" }),
    ).toBeInTheDocument();

    // assert that English content is no longer present
    await expect(
      canvas.queryByRole("heading", { name: "Welcome" }),
    ).not.toBeInTheDocument();

    // act: switch back to English
    await userEvent.click(
      canvas.getByRole("button", { name: /Passer en anglais/i }),
    );

    // assert English content
    await expect(
      canvas.getByRole("heading", { name: "Welcome" }),
    ).toBeInTheDocument();

    // assert that French content is no longer present
    await expect(
      canvas.queryByRole("heading", { name: "Bienvenue" }),
    ).not.toBeInTheDocument();
  },
};

export const KeyboardInteraction = {
  play: async ({ canvas, userEvent }) => {
    // assert initial English content
    await expect(
      canvas.getByRole("heading", { name: "Welcome" }),
    ).toBeInTheDocument();

    // navigate to the button using Tab
    await userEvent.tab();

    const button = canvas.getByRole("button", {
      name: /Switch to French/i,
    });

    // assert that the button has focus
    await expect(button).toHaveFocus();

    // activate the button using Enter
    await userEvent.keyboard("{Enter}");

    // assert French content
    await expect(
      canvas.getByRole("heading", { name: "Bienvenue" }),
    ).toBeInTheDocument();

    const buttonFr = canvas.getByRole("button", {
      name: /Passer en anglais/i,
    });

    // verify that the button retains focus
    await expect(buttonFr).toHaveFocus();

    // activate the button using Space
    await userEvent.keyboard("[Space]"); //{Space or { } both work as well

    // assert English content
    await expect(
      canvas.getByRole("heading", { name: "Welcome" }),
    ).toBeInTheDocument();

    // verify that the button retains focus
    await expect(
      canvas.getByRole("button", { name: /Switch to French/i }),
    ).toHaveFocus();
  },
};
