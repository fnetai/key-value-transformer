/**
 * @function
 * @description Recursively checks all keys in a given object or array, allowing the callback to update keys or remove them.
 * @param {Object} args - Function parameters.
 * @param {Object|Array} args.data - The object or array to be traversed recursively.
 * @param {Function} args.callback - A callback function to process each key. Should return an array [newKey, newValue] or null to remove the key.
 * @returns {Object|Array} The modified object or array.
 */
export default async ({ data, callback }) => {
  /**
   * Internal function to handle recursion.
   * @param {Object|Array} currentData - The current object or array being traversed.
   * @returns {Object|Array} The modified object or array.
   */
  const traverse = (currentData) => {
    if (Array.isArray(currentData)) {
      return currentData.reduce((acc, item, index) => {
        const result = callback(index, item);
        if (result !== null) {
          const [newKey, newValue] = result;
          acc[newKey !== undefined ? newKey : index] =
            typeof newValue === 'object' && newValue !== null
              ? traverse(newValue)
              : newValue;
        }
        return acc;
      }, []);
    } else if (typeof currentData === 'object' && currentData !== null) {
      return Object.entries(currentData).reduce((acc, [key, value]) => {
        const result = callback(key, value);
        if (result !== null) {
          const [newKey, newValue] = result;
          acc[newKey !== undefined ? newKey : key] =
            typeof newValue === 'object' && newValue !== null
              ? traverse(newValue)
              : newValue;
        }
        return acc;
      }, {});
    }
    return currentData;
  };

  return traverse(data);
};