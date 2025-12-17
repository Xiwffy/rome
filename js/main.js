const romanValues = {
    'I': 1,
    'V': 5,
    'X': 10,
    'L': 50,
    'C': 100,
    'D': 500,
    'M': 1000
};

function romanToInteger(romanNumber) {
    let result = 0;
    
    for (let i = 0; i < romanNumber.length; i++) {
        const currentValue = romanValues[romanNumber[i]];
        
        if (i < romanNumber.length - 1 && currentValue < romanValues[romanNumber[i + 1]]) {
            result -= currentValue;
        } else {
            result += currentValue;
        }
    }
    
    return result;
}

console.log("III =", romanToInteger("III"));
console.log("LVIII =", romanToInteger("LVIII"));
console.log("MCMXCIV =", romanToInteger("MCMXCIV"));