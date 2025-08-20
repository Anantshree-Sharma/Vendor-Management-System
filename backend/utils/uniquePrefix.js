function uniquePrefix(length) {
  const characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let result = "";
  for (let i = 0; i < length; i++) {
    const char = characters.charAt(
      Math.floor(Math.random() * characters.length)
    );
    result += char;
  }
  return result;
}

module.exports = uniquePrefix;
