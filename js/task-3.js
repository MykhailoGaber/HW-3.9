function findLongestWord(string) {
  const words = string.split(' ');
  let longestWord = words[0];

  for (let i = 1; i < words.length; i++) {
    if (words[i].length > longestWord.length) {
      longestWord = words[i];
    };
  };

  return longestWord;
};

console.log(findLongestWord('JavaScript is awesome'));
console.log(findLongestWord('Hello world!'));