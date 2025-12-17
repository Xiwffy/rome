function intToRoman(num) {
    const values = [
        [1000, 'M'],
        [900, 'CM'],
        [500, 'D'],
        [400, 'CD'],
        [100, 'C'],
        [90, 'XC'],
        [50, 'L'],
        [40, 'XL'],
        [10, 'X'],
        [9, 'IX'],
        [5, 'V'],
        [4, 'IV'],
        [1, 'I']
    ];
    
    let result = "";
    
    for (let i = 0; i < values.length; i++) {
        const value = values[i][0];
        const symbol = values[i][1];
        
        while (num >= value) {
            result += symbol;
            num -= value;
        }
    }
    
    return result;
}

console.log("1994 =", intToRoman(1994));  
console.log("58 =", intToRoman(58));      
console.log("3 =", intToRoman(3));       
console.log("3999 =", intToRoman(3999));  

function convertNumber() {
    const input = prompt("Введите число (1-3999):");
    const num = parseInt(input);
    
    if (!isNaN(num) && num >= 1 && num <= 3999) {
        const roman = intToRoman(num);
        console.log(`Число ${num} в римской записи: ${roman}`);
        alert(`Римское число: ${roman}`);
    } else {
        console.log("Ошибка! Число должно быть от 1 до 3999");
        alert("Ошибка! Число должно быть от 1 до 3999");
    }
}