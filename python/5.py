def is_valid_roman(s):
    if not s:
        return False

    roman = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
    for char in s:
        if char not in roman:
            return False

    if "VV" in s or "LL" in s or "DD" in s:
        return False

    # Проверяем 4+ одинаковых символа подряд
    if "IIII" in s or "XXXX" in s or "CCCC" in s or "MMMM" in s:
        return False

    for i in range(len(s) - 1):
        if roman[s[i]] < roman[s[i + 1]]:
            if s[i] == 'I' and s[i + 1] not in ('V', 'X'):
                return False
            if s[i] == 'X' and s[i + 1] not in ('L', 'C'):
                return False
            if s[i] == 'C' and s[i + 1] not in ('D', 'M'):
                return False
            if s[i] in ('V', 'L', 'D'):
                return False

    return True

tests = ["MCMXCIV", "IIII", "VV", "IX", "IL", "III", "IV", "IC"]
for test in tests:
    print(f"{test}: {is_valid_roman(test)}")

s = input("Введите римское число: ").strip().upper()
print(f"Результат: {is_valid_roman(s)}")