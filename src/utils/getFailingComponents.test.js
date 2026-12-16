import { test, expect } from "vitest";
import { getFailingComponents } from "./getFailingComponents";

test("returns component names when violations exist", () => {
  const auditResults = [
    { component: "LanguageSwitcher", violations: 0 },
    { component: "LanguageSelector", violations: 0 },
    { component: "LanguageDropdown", violations: 1 },
    { component: "SettingsCard", violations: 2 },
  ];
  const failingComponents = getFailingComponents(auditResults);

  expect(failingComponents).toEqual(["LanguageDropdown", "SettingsCard"]);
});

test("returns an empty array when all components pass", () => {
  const auditResults = [
    { component: "LanguageSwitcher", violations: 0 },
    { component: "LanguageSelector", violations: 0 },
    { component: "LanguageDropdown", violations: 0 },
    { component: "SettingsCard", violations: 0 },
  ];
  const failingComponents = getFailingComponents(auditResults);

  expect(failingComponents).toEqual([]);
});

test("returns an empty array when the input is empty", () => {
  const auditResults = [];
  const failingComponents = getFailingComponents(auditResults);

  expect(failingComponents).toEqual([]);
});

test("excludes components with nonumeric violation counts", () => {
  const auditResults = [
    { component: "LanguageSwitcher", violations: "1" },
    { component: "LanguageSelector", violations: 0 },
    { component: "LanguageDropdown", violations: "1" },
    { component: "SettingsCard", violations: 1 },
  ];
  const failingComponents = getFailingComponents(auditResults);

  expect(failingComponents).toEqual(["SettingsCard"]);
});

test("does not mutate the original audit results", () => {
  const auditResults = [
    { component: "LanguageSwitcher", violations: 0 },
    { component: "LanguageSelector", violations: 0 },
    { component: "LanguageDropdown", violations: 1 },
    { component: "SettingsCard", violations: 2 },
  ];

  const auditResultsCopy = structuredClone(auditResults);

  getFailingComponents(auditResults);

  expect(auditResults).toEqual(auditResultsCopy);
});
