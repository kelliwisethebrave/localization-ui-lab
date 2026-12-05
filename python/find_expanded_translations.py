def find_expanded_translations(source, target, threshold=1.5):
    expanded_translations = []

    for key, value in source.items():
        target_text = target.get(key)

        if (
            isinstance(value, str)
            and isinstance(target_text, str)
            and len(value) > 0
            and len(target_text) > len(value) * threshold
        ):
            expanded_translations.append(key)
    return expanded_translations


if __name__ == "__main__":
    en = {
        "title": "Settings",
        "save": "Save",
        "cancel": "Cancel",
    }

    de = {
        "title": "Einstellungen",
        "save": "Speichern",
        "cancel": "Abbrechen",
    }

    assert find_expanded_translations(en, de) == ["title", "save"]
    print(find_expanded_translations(en, de))

    en = {
        "title": "Settings",
        "save": "Save",
    }

    de = {
        "title": "Einstellungen",
    }
    assert find_expanded_translations(en, de) == ["title"]
    print(find_expanded_translations(en, de))

    print("All assertions passed.")
