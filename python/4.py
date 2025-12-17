def int_to_roman(num):
    values = [
        (1000, 'M'),
        (900, 'CM'),
        (500, 'D'),
        (400, 'CD'),
        (100, 'C'),
        (90, 'XC'),
        (50, 'L'),
        (40, 'XL'),
        (10, 'X'),
        (9, 'IX'),
        (5, 'V'),
        (4, 'IV'),
        (1, 'I')
    ]

    result = ""
    for value, symbol in values:
        while num >= value:
            result += symbol
            num -= value
    return result

palindromes = []

for number in range(1, 1001):
    roman_num = int_to_roman(number)

    if roman_num == roman_num[::-1]:
        palindromes.append((number, roman_num))

print("Римские числа-палиндромы от 1 до 1000:")
print(f"Всего найдено: {len(palindromes)}\n")

for arabic, roman in palindromes:
    print(f"{arabic:4} = {roman}")