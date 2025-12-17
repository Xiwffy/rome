function isValidRoman(s) {
    if (!s) return false;
    
    const values = {I:1, V:5, X:10, L:50, C:100, D:500, M:1000};
    
    for (let char of s) if (!values[char]) return false;
    
    const forbidden = ["VV", "LL", "DD", "IIII", "XXXX", "CCCC", "MMMM"];
    for (let seq of forbidden) if (s.includes(seq)) return false;
    
    for (let i = 0; i < s.length - 1; i++) {
        const curr = s[i], next = s[i+1];
        if (values[curr] < values[next]) {
            const validSubtractions = {
                'I': ['V', 'X'],
                'X': ['L', 'C'],
                'C': ['D', 'M']
            };
            if (!validSubtractions[curr] || !validSubtractions[curr].includes(next)) {
                return false;
            }
        }
    }
    
    return true;
}

console.log("Краткие тесты:");
["MCMXCIV", "IIII", "IX", "IL", "MMMCMXCIX", "VIV"].forEach(test => {
    console.log(`${test}: ${isValidRoman(test)}`);
});