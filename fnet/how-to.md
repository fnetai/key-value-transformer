
# Developer Guide for @fnet/key-value-transformer

## Overview

`@fnet/key-value-transformer` is a utility library designed for developers who need to traverse and manipulate key-value pairs within complex nested structures, such as objects and arrays. By using a simple callback function, you can rename keys, modify values, or remove properties entirely. The library handles recursive traversal, simplifying the process of deep transformations on JavaScript objects and arrays.

## Installation

To install `@fnet/key-value-transformer`, you can use either npm or yarn. Here’s how:

Using npm:
```bash
npm install @fnet/key-value-transformer
```

Using yarn:
```bash
yarn add @fnet/key-value-transformer
```

## Usage

`@fnet/key-value-transformer` exports a main function that takes an object or an array and a callback function as arguments. The callback function is applied to each key-value pair, allowing modifications like changing keys, updating values, or removing entries.

### Example Usage

First, import the library in your JavaScript or TypeScript file:

```javascript
import transform from '@fnet/key-value-transformer';

const data = {
  name: 'John Doe',
  address: {
    city: 'New York',
    state: 'NY'
  },
  projects: ['Project1', 'Project2']
};

const transformedData = transform({
  data,
  callback: (key, value) => {
    // Convert all object keys to uppercase
    const newKey = key.toUpperCase();
    // Example modification: add "Updated" to all project names
    const newValue = key === 'projects' ? value.map(v => v + ' Updated') : value;
    return [newKey, newValue];
  }
});

console.log(transformedData);
```

## Examples

Here are some straightforward examples demonstrating typical transformations:

### Example 1: Key Transformation and Value Removal

```javascript
const inputData = {
  firstName: 'Jane',
  lastName: 'Doe',
  email: 'jane.doe@example.com'
};

const cleanedData = transform({
  data: inputData,
  callback: (key, value) => {
    if (key === 'email') {
      // Remove the email key
      return null;
    }
    // Keep the key as-is
    return [key, value];
  }
});

console.log(cleanedData); // Output: { firstName: 'Jane', lastName: 'Doe' }
```

### Example 2: Renaming Keys

```javascript
const userData = {
  user_id: 123,
  user_name: 'jdoe'
};

const updatedData = transform({
  data: userData,
  callback: (key, value) => {
    const keyMapping = {
      user_id: 'id',
      user_name: 'username'
    };

    const newKey = keyMapping[key] || key;
    return [newKey, value];
  }
});

console.log(updatedData); // Output: { id: 123, username: 'jdoe' }
```

## Acknowledgement

This library was developed and maintained by the team at [Your Organization]. Special thanks to contributors who assisted in improving the library with valuable feedback and code contributions.

By following this guide, developers can effectively utilize `@fnet/key-value-transformer` to perform deep transformations on their data structures, making it an essential utility for modern JavaScript applications.