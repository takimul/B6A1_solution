## ১. Interface এবং Type এর মধ্যে পার্থক্য

TypeScript এ `interface` এবং `type` দুটোই ডেটা বা অবজেক্টের স্ট্রাকচার ডিফাইন করতে ব্যবহার হয়। তবে এগুলোর মধ্যে কিছু মূল পার্থক্য আছে।

- **Interface:**

  - মূলত অবজেক্টের কাঠামো বা ক্লাসের জন্য কনট্র্যাক্ট হিসেবে ব্যবহৃত হয়।
  - Interface একাধিকবার ডিক্লেয়ার করা যায়, এতে মের্জিং হয়।
  - শুধু অবজেক্ট টাইপ নয়, ক্লাসে ইমপ্লিমেন্ট করতেও পারে।

- **Type Alias:**
  - Type দিয়ে আমরা যেকোনো টাইপের (যেমন, union, primitive, tuple, ইত্যাদি) নাম দিতে পারি।
  - একাধিকবার ডিক্লেয়ার করলে এরর দেখাবে।
  - কেবল অবজেক্ট নয়, বিভিন্ন কম্পোজিশন বা union/ intersection টাইপ বানাতে ব্যবহার হয়।

**উদাহরণ:**

```ts
interface User {
  name: string;
  age: number;
}

type ID = string | number;
```

## ২. keyof কীওয়ার্ডের ব্যবহার

`keyof` মূলত কোনো অবজেক্টের সব key কে টাইপ হিসেবে বের করতে ব্যবহার করা হয়। এটি generic প্রোগ্রামিংয়ে খুব কাজে লাগে।

**উদাহরণ:**

```ts
interface Person {
  name: string;
  age: number;
}

type PersonKeys = keyof Person; // "name" | "age"

const key1: PersonKeys = "name"; // ঠিক আছে
// const key2: PersonKeys = "gender"; // এরর হবে
```
