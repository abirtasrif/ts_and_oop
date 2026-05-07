# Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? Explain the concept of type narrowing.

**Author**: Abir Tasrif Anto

## Introduction:

`any`is like removing all the safety inspections- while we can build faster, but the program might collapse where `unknown` is like having an inspector checking everything before using.

## Why using `any` is bad decision

While using `any`, TypeScript stops checking entirely. But app may return error due to type mistake. for example below function will not work but types will not give an error-

```
let data: any = "hello";
data.toFixed(2);
```

## Why using `unknown` is better

unknown is will accept any value, but it'll force to check what it is. If we run the previous code, with `unknown` , it will not be compiled

```
let data: any = "hello";
data.toFixed(2);
```

but it will run fine when we use `unknown` insstead

```
let data: unknown = "hello";
if (typeof data === "string") {
    console.log(data.toUpperCase());
}
```

## Type Narrowing

Type narrowing just means "checking the type before using it". Below is the example where narrowing is done to confirm the type before execution

```
function handleInput(input: unknown) {
    if (typeof input === "string") {
        return input.toLowerCase();
    }

    if (typeof input === "number") {
        return input * 2;
    }

    return "I don't know what this is";
}
```

## Conlusion

Using `unknown` is always better than using `any`. It will need onoy one `if` statement but will be helpful in the long run.
