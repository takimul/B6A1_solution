const formatValue = (
  transformValue: number | string | boolean
): number | string | boolean => {
  if (typeof transformValue === "number") {
    return transformValue * 10;
  } else if (typeof transformValue === "string") {
    return transformValue.toUpperCase();
  } else {
    return !transformValue;
  }
};

const getLength = <T>(lengthOfValue: T[] | string): number => {
  if (typeof lengthOfValue === "string") {
    return lengthOfValue.length;
  } else {
    return lengthOfValue.length;
  }
};

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails() {
    const getName = this.name
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    return `'Name: ${getName}, Age: ${this.age}'`;
  }
}

const filterByRating = (
  items: { title: string; rating: number }[]
): { title: string; rating: string }[] => {
  return items
    .filter((item) => item.rating >= 0 && item.rating <= 5)
    .filter((item) => item.rating >= 4)
    .map((item) => ({
      title: item.title,
      rating: item.rating.toFixed(1),
    }));
};

const filterActiveUsers = (
  users: { id: number; name: string; email: string; isActive: boolean }[]
): { id: number; name: string; email: string; isActive: boolean }[] => {
  return users.filter((user) => {
    return user.isActive === true;
  });
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book): void {
  const availability = book.isAvailable ? "Yes" : "No";
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
  );
}

function getUniqueValues(array1: number[], array2: number[]): number[] {
  const result: number[] = [];

  for (let i = 0; i < array1.length; i++) {
    if (!result.includes(array1[i])) {
      result.push(array1[i]);
    }
  }

  for (let i = 0; i < array2.length; i++) {
    if (!result.includes(array2[i])) {
      result.push(array2[i]);
    }
  }

  return result;
}

interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

function calculateTotalPrice(products: Product[]): number {
  return products.reduce((total, product) => {
    let productTotal = product.price * product.quantity;

    if (product.discount !== undefined) {
      productTotal -= productTotal * (product.discount / 100);
    }

    return total + productTotal;
  }, 0);
}
