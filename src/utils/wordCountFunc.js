const wordCountFunc = (value) => {
  let words = String(value).split(" ");
  let wordCount = 0;

  for (let i = 0; i < words.length; i++) {
    if (words[i] === " " || words[i] === "") {
      continue;
    } else {
      wordCount++;
    }
  }

  return wordCount;
};

export default wordCountFunc;
