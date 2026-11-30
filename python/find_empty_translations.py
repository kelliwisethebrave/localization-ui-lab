def find_empty_translations(translations):
    empty_strings = []
    for key, value in translations.items():
        if isinstance(value, str) and value.strip() == "":
            empty_strings.append(key)
    return empty_strings

if __name__ == "__main__":
    # Test 1: Mixed translations
    fr = {
        "greeting": "Bonjour",
        "farewell": "",
        "save": "Enregistrer",
        "cancel": "   ",
        "settings": "Paramètres",
    }

    print(find_empty_translations(fr))

    # Test 2: Empty dictionary
    print(find_empty_translations({}))

    # Test 3: All translations present
    fr = {
        "greeting": "Bonjour",
        "save": "Enregistrer",
        "cancel": "Annuler",
    }

    print(find_empty_translations(fr))

    # Test 4: Empty translations and non-string values
    fr = {
        "greeting": "",
        "save": "   ",
        "cancel": "",
        "count": 42,
        "placeholder": None,
    }

    print(find_empty_translations(fr))
