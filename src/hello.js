function hello(name = "World") {
  const safe = String(name).trim() || "World";
  return `Hello, ${safe}!`;
}

function goodbye(name = "World") {
  const safe = String(name).trim() || "World";
  return `Goodbye, ${safe}!`
}

module.exports = { hello, goodbye };
