const charCountFunc = (value) => {
  let chars = String(value).split("");

  let characterCount = 0;
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === " ") {
      continue;
    } else {
      characterCount++;
    }
  }

  return characterCount;
};

export default charCountFunc;
