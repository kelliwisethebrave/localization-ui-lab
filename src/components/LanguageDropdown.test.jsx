import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import userEvent from "@testing-library/user-event";
import LanguageDropdown from "./LanguageDropdown";

describe("LanguageDropdown", () => {
  it("renders a dropdown with an accessible label", () => {
    // Step 1: Render the component
    render(<LanguageDropdown />);

    // Step 2: Find the dropdown
    const dropdown = screen.getByRole("combobox", { name: /select language/i });

    // Step 3: Check that the dropdown is present
    expect(dropdown).toBeInTheDocument();
  });

  it("defaults to English", () => {
    render(<LanguageDropdown />);

    // Step 2: Find the dropdown
    const dropdown = screen.getByRole("combobox", { name: /select language/i });

    // Step 3: Check the drop down's initial language

    expect(dropdown).toHaveValue("en");
    expect(dropdown).toHaveDisplayValue("English");
    expect(screen.getByText("Selected language: en")).toBeInTheDocument();
  });

  it("renders all supported language options", () => {
    render(<LanguageDropdown />);

    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(4);

    expect(options[0].textContent).toBe("English");
    expect(options[0].value).toBe("en");

    expect(options[1].textContent).toBe("Français");
    expect(options[1].value).toBe("fr");

    expect(options[2].textContent).toBe("Español");
    expect(options[2].value).toBe("es");

    expect(options[3].textContent).toBe("Deutsch");
    expect(options[3].value).toBe("de");

    const actualOptions = options.map((option) => ({
      label: option.textContent,
      value: option.value,
    }));

    expect(actualOptions).toEqual([
      { label: "English", value: "en" },
      { label: "Français", value: "fr" },
      { label: "Español", value: "es" },
      { label: "Deutsch", value: "de" },
    ]);
  });

  it("updates the selected language when a user selects an option", async () => {
    const user = userEvent.setup();
    render(<LanguageDropdown />);

    const dropdown = screen.getByRole("combobox", { name: /select language/i });

    await user.selectOptions(dropdown, "fr");

    expect(dropdown).toHaveValue("fr");
    expect(dropdown).toHaveDisplayValue("Français");
    expect(screen.getByText("Selected language: fr")).toBeInTheDocument();
    expect(screen.queryByText("Selected language: en")).not.toBeInTheDocument();
  });

  it("generates unique IDs for multiple dropdown instances.", () => {
    render(
      <>
        <LanguageDropdown /> <LanguageDropdown />
      </>,
    );

    const dropdowns = screen.getAllByRole("combobox", {
      name: /select language/i,
    });

    expect(dropdowns).toHaveLength(2);

    const dropdownOneId = dropdowns[0].id;
    const dropdownTwoId = dropdowns[1].id;

    expect(dropdownOneId).toBeTruthy();
    expect(dropdownTwoId).toBeTruthy();
    expect(dropdownOneId).not.toBe(dropdownTwoId);
  });

  it("maintains independent selection state across dropdown instances", async () => {
    const user = userEvent.setup();

    render(
      <>
        <LanguageDropdown /> <LanguageDropdown />
      </>,
    );

    const dropdowns = screen.getAllByRole("combobox", {
      name: /select language/i,
    });

    expect(dropdowns[0]).toHaveValue("en");
    expect(dropdowns[1]).toHaveValue("en");

    await user.selectOptions(dropdowns[0], "fr");

    expect(dropdowns[0]).toHaveValue("fr");
    expect(dropdowns[1]).toHaveValue("en");

    await user.selectOptions(dropdowns[1], "de");

    expect(dropdowns[0]).toHaveValue("fr");
    expect(dropdowns[1]).toHaveValue("de");
    // alternately - only this one or the other can be active in one test 
    // without resetting
    //
    // const [firstDropdown, secondDropdown] = screen.getAllByRole("combobox", {
    //   name: /select language/i,
    // });

    // expect(firstDropdown).toHaveValue("en");
    // expect(secondDropdown).toHaveValue("en");

    // await user.selectOptions(firstDropdown, "fr");

    // expect(firstDropdown).toHaveValue("fr");
    // expect(secondDropdown).toHaveValue("en");
  });
});
