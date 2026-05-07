// // Solutions for Problem 1
function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter((num) => num % 2 === 0);
}

// Solutions for Problem 2
function reverseString(str: string): string {
  return str.split("").reverse().join("");
}

// Solutions for Problem 3
type StringOrNumber = string | number;

function checkType(input: StringOrNumber): "String" | "Number" {
  return typeof input === "string" ? "String" : "Number";
}

// Solutions for Problem 4
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Solutions for Problem 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

interface BookWithReadStatus extends Book {
  isRead: boolean;
}

function toggleReadStatus(book: Book): BookWithReadStatus {
  return {
    ...book,
    isRead: true,
  };
}

// Solutions for Problem 6
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `The student's name is: ${this.name}, Age: ${this.age} and the Grade acheived is: ${this.grade}`;
  }
}

// Solutions for Problem 7
function getIntersection(arr1: number[], arr2: number[]): number[] {
  const set2 = new Set(arr2);
  return arr1.filter((item) => set2.has(item));
}
