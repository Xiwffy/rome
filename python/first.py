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

num = int(input("Введите число (1-3999): "))
if 1 <= num <= 3999:
    print(f"Римское число: {int_to_roman(num)}")
else:
    print("Число должно быть от 1 до 3999")