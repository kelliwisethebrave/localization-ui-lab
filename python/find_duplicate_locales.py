def find_duplicate_locales(locales):
    seen = set()
    duplicates = []
    duplicate_set = set()

    for locale in locales:
        if locale in seen:
            if locale not in duplicate_set:
                duplicate_set.add(locale)
                duplicates.append(locale)
        else:
            seen.add(locale)
    return duplicates


if __name__ == "__main__":
    # Repeated duplicate

    locales = ["fr", "fr", "fr"]

    print(find_duplicate_locales(locales))
    assert find_duplicate_locales(locales) == [
        "fr",
    ]

    # Multiple duplicates

    locales = ["en", "fr", "es", "fr", "de", "en", "pt-BR", "pt-BR"]
    print(find_duplicate_locales(locales))
    assert find_duplicate_locales(locales) == ["fr", "en", "pt-BR"]

    # Single duplicate
    locales = ["en", "fr", "en"]
    print(find_duplicate_locales(locales))
    assert find_duplicate_locales(locales) == ["en"]

    # No duplicates

    locales = ["en", "fr", "es"]
    print(find_duplicate_locales(locales))
    assert find_duplicate_locales(locales) == []

    # Empty input
    locales = []
    print(find_duplicate_locales(locales))
    assert find_duplicate_locales(locales) == []

    # Distinct regional locales
    locales = "fr", "fr-CA", "fr"
    print(find_duplicate_locales(locales))
    assert find_duplicate_locales(locales) == ["fr"]

    print("All assertions passed.")
