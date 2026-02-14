function formatString(string) {
    if (string.length > 40) {
        return string.slice(0, 40) + '...';
    };
    return string;
};

console.log(formatString('Let me introduce myself. My name is Mariya I am a 20-year-old student from Donetsk. I study at the university in my native town and my future profession is bookkeeping.'));
console.log(formatString('Let me introduce myself.'));