
// Validate inputs: arrays of objects where each object has numeric `id`.
function validateArray(arr, name) {
  if (!Array.isArray(arr)) {
    throw new TypeError(`${name} must be an array`);
  }
  for (const item of arr) {
    if (!item || typeof item !== 'object' || typeof item.id !== 'number') {
      throw new TypeError(`${name} must contain objects with a numeric id`);
    }
  }
}

// Find the index of the object with a given id in an array, or -1 if not found.
function findIndexById(arr, id) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].id === id) return i;
  }
  return -1;
}

// Shallowly copy properties from source into target. Returns target.
function shallowMerge(target, source) {
  for (const key of Object.keys(source)) {
    target[key] = source[key];
  }
  return target;
}


function mergeById(arr1, arr2) {
  validateArray(arr1, 'arr1');
  validateArray(arr2, 'arr2');

  // Start with shallow copies of arr1 items so we don't mutate inputs.
  const result = arr1.map((o) => ({ ...o }));

  // For each object in arr2: find if same id exists in result.
  // If found, shallow-merge source into existing object. If not, push a copy.
  for (const obj of arr2) {
    const idx = findIndexById(result, obj.id);
    if (idx === -1) {
      result.push({ ...obj });
    } else {
      shallowMerge(result[idx], obj);
    }
  }

  // Sort ascending by numeric id before returning.
  result.sort((a, b) => a.id - b.id);
  return result;
}

// Test cases
console.log('Example 1:');
const arr1a = [{ id: 1, x: 1 }, { id: 2, x: 9 }];
const arr2a = [{ id: 3, x: 5 }];
console.log('Input arr1 =', JSON.stringify(arr1a));
console.log('Input arr2 =', JSON.stringify(arr2a));
console.log('Output =', JSON.stringify(mergeById(arr1a, arr2a)));
console.log();

console.log('Example 2:');
const arr1b = [{ id: 1, x: 2, y: 3 }, { id: 2, x: 3, y: 6 }];
const arr2b = [{ id: 2, x: 10, y: 20 }, { id: 3, x: 0, y: 0 }];
console.log('Input arr1 =', JSON.stringify(arr1b));
console.log('Input arr2 =', JSON.stringify(arr2b));
console.log('Output =', JSON.stringify(mergeById(arr1b, arr2b)));
console.log();

console.log('Example 3:');
const arr1c = [{ id: 1, b: { b: 94 }, v: [4, 3], y: 48 }];
const arr2c = [{ id: 1, b: { c: 84 }, v: [1, 3] }];
console.log('Input arr1 =', JSON.stringify(arr1c));
console.log('Input arr2 =', JSON.stringify(arr2c));
console.log('Output =', JSON.stringify(mergeById(arr1c, arr2c)));
console.log();

