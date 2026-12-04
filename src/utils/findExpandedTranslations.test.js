import { test, expect } from "vitest";
import { findExpandedTranslations } from "./findExpandedTranslations";

// Translations exceeding the default threshold
// Expected: ["title", "save"]
test("returns translations exceeding the default threshold", () => {
  const en = {
    title: "Settings",
    save: "Save",
    cancel: "Cancel",
  };

  const de = {
    title: "Einstellungen",
    save: "Speichern",
    cancel: "Abbrechen",
  };

  const expandedTranslations = findExpandedTranslations(en, de);
  expect(expandedTranslations).toEqual(["title", "save"]);
});

// Translation exactly at the threshold (boundary value testing)
// Expected: []

test("returns an empty array when a translation's length is exactly at the threshold", () => {
  const en = { action: "Cancel" };
  const de = { action: "Abbrechen" };

  const expandedTranslations = findExpandedTranslations(en, de, 1.5);
  expect(expandedTranslations).toEqual([]);
});

// Translations shorter than the source
// Expected: []

test("returns an empty array when translations are shorter than the source", () => {
  const en = { writing: "Pencil" };
  const de = { writing: "Stift" };

  const expandedTranslations = findExpandedTranslations(en, de, 1.5);
  expect(expandedTranslations).toEqual([]);
});

// Missing target translation
// Expected: []

test("returns an empty array when the target translation object is empty", () => {
  const en = {
    title: "Settings",
    save: "Save",
    cancel: "Cancel",
  };

  const de = {};

  const expandedTranslations = findExpandedTranslations(en, de, 1.5);
  expect(expandedTranslations).toEqual([]);
});

test("returns an empty array when the target translation is empty", () => {
  const en = {
    title: "Settings",
    save: "Save",
    cancel: "Cancel",
  };

  const de = {
    title: "",
    save: "",
    cancel: "",
  };

  const expandedTranslations = findExpandedTranslations(en, de, 1.5);
  expect(expandedTranslations).toEqual([]);
});

// Empty source string
// Expected: []

test("returns an empty array when the source strings are empty", () => {
  const en = {
    title: "",
    save: "",
    cancel: "",
  };

  const de = {
    title: "Einstellungen",
    save: "Speichern",
    cancel: "Abbrechen",
  };

  const expandedTranslations = findExpandedTranslations(en, de, 1.5);
  expect(expandedTranslations).toEqual([]);
});

// Non-string source value
// Expected: []

test("returns an empty array when the source values are not strings", () => {
  const en = {
    title: 9,
    save: null,
    cancel: false,
  };

  const de = {
    title: "Einstellungen",
    save: "Speichern",
    cancel: "Abbrechen",
  };

  const expandedTranslations = findExpandedTranslations(en, de, 1.5);
  expect(expandedTranslations).toEqual([]);
});

// Non-string target value
// Expected: []

test("returns an empty array when the target values are not strings", () => {
  const en = {
    title: "Settings",
    save: "Save",
    cancel: "Cancel",
  };

  const de = {
    title: 9,
    save: null,
    cancel: false,
  };

  const expandedTranslations = findExpandedTranslations(en, de, 1.5);
  expect(expandedTranslations).toEqual([]);
});

// Custom threshold of 2.0
// Expected: ["save"]

test("returns translations exceeding a custom threshold", () => {
  const en = {
    title: "Settings",
    save: "Save",
    cancel: "Cancel",
  };

  const de = {
    title: "Einstellungen",
    save: "Speichern",
    cancel: "Abbrechen",
  };

  const expandedTranslations = findExpandedTranslations(en, de, 2);
  expect(expandedTranslations).toEqual(["save"]);
});

// Empty source object
// Expected: []
test("returns an empty array when the source object is empty", () => {
  const en = {};

  const de = {
    title: "Einstellungen",
    save: "Speichern",
    cancel: "Abbrechen",
  };

  const expandedTranslations = findExpandedTranslations(en, de, 2);
  expect(expandedTranslations).toEqual([]);
});

test("identifies expanded translations while ignoring extra target keys", () => {
  const en = { save: "Save" };

  const de = {
    save: "Speichern",
    cancel: "Abbrechen",
  };

  const expandedTranslations = findExpandedTranslations(en, de);
  expect(expandedTranslations).toEqual(["save"]);
});

test("identifies expanded translations while ignoring missing target keys", () => {
  const en = {
    title: "Settings",
    save: "Save",
  };

  const de = {
    title: "Einstellungen",
  };

  const expandedTranslations = findExpandedTranslations(en, de);
  expect(expandedTranslations).toEqual(["title"]);
});
