# @fnet/key-value-transformer

## Introduction

The `@fnet/key-value-transformer` is a utility that allows users to traverse an object or array recursively to modify keys or values according to a user-defined logic. This tool is designed to efficiently process large datasets where there is a need to apply consistent transformations or cleanups to the structure.

## How It Works

This tool accepts an object or an array, along with a callback function, and it traverses through each element recursively. The callback function provides the logic on how each key (or index for arrays) and its corresponding value should be transformed. If the callback function returns null for a key, that key is removed from the structure. If it returns a new key-value pair, the original key-value pair is replaced by the new one.

## Key Features

- **Recursive Traversal**: Automatically explores nested structures, applying transformations deeply within an object or array.
- **Flexible Callback**: Users define how keys and values should be updated or if they should be removed entirely.
- **Supports Objects and Arrays**: Whether your data is laid out in objects or arrays, this utility can handle it seamlessly.

## Conclusion

The `@fnet/key-value-transformer` is a straightforward tool for anyone needing to update or clean up JSON-like data structures. Its flexibility and recursive nature make it suitable for various applications, from data transformation to data cleaning, without requiring complex coding solutions.