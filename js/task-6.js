function calculateTotalSum() {
    let input;
    const numbers = [];
    let total = 0;

    while (true) {
        input = prompt('Введіть число:');

        if (input === null) {
            break
        } else {
            numbers.push(Number(input));
        };
    };

    if (numbers.length > 0) {
        for (const number of numbers) {
            total += number;
        };
        console.log(`Загальна сума чисел дорівнює ${total}`);
    };
};

calculateTotalSum();