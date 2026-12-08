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


def get_expansion_ratios(source, target):
    expansion_ratios = {}

    for key, value in source.items():
        target_text = target.get(key)

        if isinstance(value, str) and isinstance(target_text, str) and len(value) > 0:
            source_length = len(value)
            target_length = len(target_text)
            ratio = target_length / source_length

            expansion_ratios[key] = ratio
    return expansion_ratios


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

    assert get_expansion_ratios(en, de) == {
        "title": 1.625,
        "save": 2.25,
        "cancel": 1.5,
    }
    print(get_expansion_ratios(en, de))

    en = {
        "title": "Settings",
        "save": "Save",
    }

    de = {
        "title": "Einstellungen",
    }
    assert find_expanded_translations(en, de) == ["title"]
    print(find_expanded_translations(en, de))

    assert get_expansion_ratios(en, de) == {"title": 1.625}
    print(get_expansion_ratios(en, de))

    en = {
        "title": "Settings",
        "save": "Save",
    }

    de = {
        "title": "Einstellungen",
        "save": "",
    }
    assert get_expansion_ratios(en, de) == {
        "title": 1.625,
        "save": 0.0,
    }
    print(get_expansion_ratios(en, de))

    en = {
        "title": "",
        "save": 9,
        "cancel": "Cancel",
    }

    de = {
        "title": "Einstellungen",
        "save": 9,
        "cancel": 9,
    }
    assert get_expansion_ratios(en, de) == {}

    print(get_expansion_ratios(en, de))

    print("All assertions passed.")
