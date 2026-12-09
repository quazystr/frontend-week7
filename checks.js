export function createChecks(expectedCount = null) {
  let total = 0;
  let failures = 0;

  return {
    assert(condition, message) {
      total += 1;
      if (!condition) failures += 1;
      console.assert(condition, message);
    },
    get passed() {
      return total > 0 && failures === 0 &&
        (expectedCount === null || total === expectedCount);
    },
  };
}
