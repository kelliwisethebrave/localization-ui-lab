def find_unsupported_locales(translations, supported_locales):
    unsupported = []

    for key in translations:  # goes over just the keys
        if key not in supported_locales:
            unsupported.append(key)
    return unsupported


def find_unsupported_locales_comprehension(translations, supported_locales):
    unsupported = [locale for locale in translations if locale not in supported_locales]
    return unsupported


if __name__ == "__main__":
    # Test scenario: Italian and Portuguese unsupported
    translations = {
        "en": {"title": "Settings"},
        "fr": {"title": "Paramètres"},
        "es": {"title": "Configuración"},
        "de": {"title": "Einstellungen"},
        "it": {"title": "Impostazioni"},
        "pt": {"title": "Configurações"},
    }

    supported_locales = ["en", "fr", "es", "de"]

    print(find_unsupported_locales(translations, supported_locales))
    assert find_unsupported_locales(translations, supported_locales) == ["it", "pt"]

    print(find_unsupported_locales_comprehension(translations, supported_locales))
    assert find_unsupported_locales_comprehension(translations, supported_locales) == [
        "it",
        "pt",
    ]

    # Test scenario: All locales supported
    translations = {
        "en": {"title": "Settings"},
        "fr": {"title": "Paramètres"},
        "es": {"title": "Configuración"},
        "de": {"title": "Einstellungen"},
    }

    supported_locales = ["en", "fr", "es", "de"]

    print(find_unsupported_locales(translations, supported_locales))
    assert find_unsupported_locales(translations, supported_locales) == []

    print(find_unsupported_locales_comprehension(translations, supported_locales))
    assert find_unsupported_locales_comprehension(translations, supported_locales) == []

    # Test scenario: Empty translations dictionary

    translations = {}

    supported_locales = ["en", "fr", "es", "de"]

    print(find_unsupported_locales(translations, supported_locales))
    assert find_unsupported_locales(translations, supported_locales) == []

    print(find_unsupported_locales_comprehension(translations, supported_locales))
    assert find_unsupported_locales_comprehension(translations, supported_locales) == []

    # Test scenario: Empty supported locales list

    translations = {
        "en": {"title": "Settings"},
        "fr": {"title": "Paramètres"},
        "es": {"title": "Configuración"},
        "de": {"title": "Einstellungen"},
    }

    supported_locales = []

    print(find_unsupported_locales(translations, supported_locales))
    assert find_unsupported_locales(translations, supported_locales) == [
        "en",
        "fr",
        "es",
        "de",
    ]

    print(find_unsupported_locales_comprehension(translations, supported_locales))
    assert find_unsupported_locales_comprehension(translations, supported_locales) == [
        "en",
        "fr",
        "es",
        "de",
    ]

    # Test scenario: regional variants not included in supported-locales
    translations = {
        "en": {"title": "Settings"},
        "fr": {"title": "Paramètres"},
        "fr-CA": {"title": "Paramètres"},
        "pt-BR": {"title": "Configurações"},
    }

    supported_locales = ["en", "fr", "pt"]

    print(find_unsupported_locales(translations, supported_locales))
    assert find_unsupported_locales(translations, supported_locales) == [
        "fr-CA",
        "pt-BR",
    ]

    print(find_unsupported_locales_comprehension(translations, supported_locales))
    assert find_unsupported_locales_comprehension(translations, supported_locales) == [
        "fr-CA",
        "pt-BR",
    ]

    print("All assertions passed.")
