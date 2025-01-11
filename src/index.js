/**
 * @function
 * @description Recursively checks all keys in a given object or array, allowing the callback to update keys or remove them, while providing the full path of each key.
 * @param {Object} args - Function parameters.
 * @param {Object|Array} args.data - The object or array to be traversed recursively.
 * @param {Function} args.callback - A callback function to process each key. Should return an array [newKey, newValue] or null to remove the key.
 * @returns {Object|Array} The modified object or array.
 */
export default async ({ data, callback }) => {
  /**
   * Internal function to handle recursion.
   * @param {Object|Array} currentData - The current object or array being traversed.
   * @param {Array} path - The full path of the current key as an array.
   * @returns {Object|Array} The modified object or array.
   */
  const traverse = (currentData, path = []) => {
    if (Array.isArray(currentData)) {
      return currentData.reduce((acc, item, index) => {
        const currentPath = [...path, index];
        const result = callback(index, item, currentPath);
        if (result !== null) {
          const [newKey, newValue] = result;
          acc[newKey !== undefined ? newKey : index] =
            typeof newValue === 'object' && newValue !== null
              ? traverse(newValue, currentPath)
              : newValue;
        }
        return acc;
      }, []);
    } else if (typeof currentData === 'object' && currentData !== null) {
      return Object.entries(currentData).reduce((acc, [key, value]) => {
        const currentPath = [...path, key];
        const result = callback(key, value, currentPath);
        if (result !== null) {
          const [newKey, newValue] = result;
          acc[newKey !== undefined ? newKey : key] =
            typeof newValue === 'object' && newValue !== null
              ? traverse(newValue, currentPath)
              : newValue;
        }
        return acc;
      }, {});
    }
    return currentData;
  };

  return traverse(data);
};