function checkForSpam(message) {
    const lowerCaseMessage = message.toLowerCase();

    return lowerCaseMessage.includes('spam') || lowerCaseMessage.includes('sale');
};

console.log(checkForSpam('Latest news'));
console.log(checkForSpam('Get best sale offers now!'));
console.log(checkForSpam('SPAM You can win know!'));