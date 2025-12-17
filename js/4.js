function intToRoman(num) {
    const values = [
        [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
        [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
        [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
    ];
    
    let result = "";
    for (const [value, symbol] of values) {
        while (num >= value) result += symbol, num -= value;
    }
    return result;
}

const palindromes = [];

for (let i = 1; i <= 1000; i++) {
    const roman = intToRoman(i);
    if (roman === roman.split('').reverse().join('')) {
        palindromes.push({ arabic: i, roman });
    }
}

console.log("Римские палиндромы от 1 до 1000:");
console.log(`Найдено: ${palindromes.length}`);

console.log("\nПервые 20:");
palindromes.slice(0, 20).forEach(p => 
    console.log(`${p.arabic.toString().padStart(4)} = ${p.roman}`));

console.log("\nПоследние 20:");
palindromes.slice(-20).forEach(p => 
    console.log(`${p.arabic.toString().padStart(4)} = ${p.roman}`));