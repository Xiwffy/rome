symbols = {
    'I': 1,
    'V': 5,
    'X': 10,
    'L': 50,
    'C': 100,
    'D': 500,
    'M': 1000
}

s = input("Введите римскую цифру: ").upper()
output = 0
n = len(s)

for i in range(n):
    value = symbols[s[i]]
    if i < n - 1 and value < symbols[s[i + 1]]:
        output -= value
    else:
        output += value

print("Вывод:", output)

