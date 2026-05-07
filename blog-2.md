# How do Generics allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in?

**Author**: Abir Tasrif Anto

## Introduction:

Genereics let us write a single, reusable component that works with any data type while keeping full type safety. It helps to avoids the duplication of the same types of functions.

## Dublication when not using `generics`

Without generics, we end up writing the same function again and again. Below is an example-

```
function getFirstNumber(arr: number[]): number {
return arr[0];
}

function getFirstString(arr: string[]): string {
return arr[0];
}

function getFirstBoolean(arr: boolean[]): boolean {
return arr[0];
}
```

## Using Generics

The previous example became concise, clean and easy to read when we use genereics.

```
function getFirst<T>(arr: T[]): T {
return arr[0];
}

const firstNumber = getFirst([1, 2, 3]); // Type: number
const firstString = getFirst(["a", "b", "c"]); // Type: string
const firstBool = getFirst([true, false]); // Type: boolean
```

## Conclusion.

**Generics** helps to keep full type checking and reduce the code while keeping it maintainable. No need to copy a function just to change the type, we can use generics.
