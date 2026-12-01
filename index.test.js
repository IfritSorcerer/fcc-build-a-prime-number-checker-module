const assert = require('assert');
const isPrime = require('./index');

assert.strictEqual(
    isPrime(2),
    true,
);

assert.strictEqual(
    isPrime(3),
    true,
);

assert.strictEqual(
    isPrime(4),
    false,
);

assert.strictEqual(
    isPrime(5),
    true,
);