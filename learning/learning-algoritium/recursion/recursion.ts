// function sum(n: number): number {
//     console.log("เข้า function:", n);
//     if (n === 0) {
//         console.log("เจอ Base Case");
//         return 0;
//     }
//     const result = sum(n - 1);
//     console.log(
//         "กลับมาที่ n =", n,
//         "| นำ", n, "+", result
//     );
//     return n + result;
// }
// console.log("คำตอบ:", sum(5));

// function sumArray(numbers: number[], index: number): number {
//     if (index == numbers.length) {
//         return 0;
//     }
//     let result = sumArray(numbers, index + 1);
//     return result + numbers[index];
// }

// const numbers: number[] = [2, 4, 6, 8];
// console.log(sumArray(numbers, 0));

const numbersCase3: number[] = [4, 9, 2, 15, 7];

function findMax(numbers: number[], index: number = 0): number {
    if (numbers.length === 0) {
        throw new Error("Array ต้องมีอย่างน้อย 1 ตัว");
    }
    if (index === numbers.length - 1) {
        return numbers[index];
    }
    const result = findMax(numbers, index + 1);
    console.log(result);
    return Math.max(numbers[index], result);
}

console.log("test " + findMax(numbersCase3, 0));