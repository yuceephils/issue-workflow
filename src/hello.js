function hello(name = "World") {
  return `Hello, ${name}!`;
}

function goodbye(name = "World") {
  return `Goodbye, ${name}!`
}

module.exports = { hello, goodbye };
