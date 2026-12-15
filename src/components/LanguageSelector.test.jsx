import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import userEvent from "@testing-library/user-event";
import LanguageSelector from "./LanguageSelector";

describe("LanguageSelector", () => {
  it("renders an accessible language selection group", () => {
    render(<LanguageSelector />);
    // find the language selection group
    const group = screen.getByRole("group", { name: /select language/i });

    expect(group).toBeInTheDocument();
  });

  it("assigns the correct language attribute to each button", () => {
    render(<LanguageSelector />);

    const buttons = screen.getAllByRole("button");

    expect(buttons).toHaveLength(4);

    const actualButtons = buttons.map((button) => ({
      name: button.textContent,
      lang: button.getAttribute("lang"), //this is the HTML attribute,
      // can also do button.lang (DOM property)
    }));

    expect(actualButtons).toEqual([
      { name: "English", lang: "en" },
      { name: "Français", lang: "fr" },
      { name: "Español", lang: "es" },
      { name: "Deutsch", lang: "de" },
    ]);
  });

  it("maintains unique accessible label associations across instances", () => {
    render(
      <>
        <LanguageSelector />
        <LanguageSelector />
      </>,
    );

    const groups = screen.getAllByRole("group", { name: /select language/i });

    expect(groups).toHaveLength(2);

    const firstLabelId = groups[0].getAttribute("aria-labelledby");
    const secondLabelId = groups[1].getAttribute("aria-labelledby");

    expect(firstLabelId).toBeTruthy();
    expect(secondLabelId).toBeTruthy();

    expect(firstLabelId).not.toBe(secondLabelId);

    const firstLabel = document.getElementById(firstLabelId);
    const secondLabel = document.getElementById(secondLabelId);

    expect(firstLabel).toHaveTextContent("Select language");
    expect(secondLabel).toHaveTextContent("Select language");
  });

  it("maintains independent selection state across language selector instances", async () => {
    const user = userEvent.setup();

    render(
      <>
        <LanguageSelector />
        <LanguageSelector />
      </>,
    );

    const [firstGroup, secondGroup] = screen.getAllByRole("group", {
      name: /select language/i,
    });

    const firstEnglishButton = within(firstGroup).getByRole("button", {
      name: "English",
    });

    const firstFrenchButton = within(firstGroup).getByRole("button", {
      name: "Français",
    });

    const secondEnglishButton = within(secondGroup).getByRole("button", {
      name: "English",
    });

    const secondFrenchButton = within(secondGroup).getByRole("button", {
      name: "Français",
    });

    expect(firstEnglishButton).toHaveAttribute("aria-pressed", "true");
    expect(secondEnglishButton).toHaveAttribute("aria-pressed", "true");

    expect(firstFrenchButton).toHaveAttribute("aria-pressed", "false");
    expect(secondFrenchButton).toHaveAttribute("aria-pressed", "false");

    await user.click(firstFrenchButton);

    expect(firstEnglishButton).toHaveAttribute("aria-pressed", "false");
    expect(secondEnglishButton).toHaveAttribute("aria-pressed", "true");

    expect(firstFrenchButton).toHaveAttribute("aria-pressed", "true");
    expect(secondFrenchButton).toHaveAttribute("aria-pressed", "false");

  });
});
