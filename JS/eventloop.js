console.log("1. Start");

setTimeout(() => {
  console.log("2. setTimeout");
}, 0);

async function example1() {
  console.log("3. Async 1");
  setTimeout(() => {
    console.log("4. setTimeout");
  }, 0);
}

console.log("9. Middle");

async function example2() {
  console.log("5. Async 2");
  await Promise.resolve();
  console.log("6. After await");
  await Promise.resolve();
  console.log("7. After second await");
}

example2();
example1();

console.log("8. End");

