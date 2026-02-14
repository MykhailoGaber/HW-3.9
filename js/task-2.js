function calculateEngravingPrice(message, pricePerWord) {
    const words = message.split(' ');
    const numberOfWords = words.length;
    const totalPrice = numberOfWords * pricePerWord;
    return totalPrice;
};

console.log(calculateEngravingPrice('JavaScript is awsome', 10));