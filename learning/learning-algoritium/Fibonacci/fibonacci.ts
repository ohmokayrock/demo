// \[
// F(n)=F(n-1)+F(n-2)
// \]

// function fibonacci(data: number[], seq: number) {
//     let seq1 = seq - 1;
//     let seq2 = seq - 2;
//     const result: number = data[seq1] + data[seq2];
//     return result;
// }

// const test: number[] = [0, 1, 8, 10, 9, 7, 8, 13, 21, 34];
// console.log(fibonacci(test, 5));

function fibonacci(n: number): number {
    if (n === 0) return 0;
    if (n === 1) return 1;
    console.log("เริ่ม Function:", n);

    const minus = n - 1;
    console.log("minus: " +   minus);
    const result1 = fibonacci(minus);
    console.log("กลับมาที่ n1:", n, "| result1:", result1);
    return result1;

    // const result2 = fibonacci(n - 2);
    // console.log("กลับมาที่ n2:", n, "| result2:", result2);

    // return result1 + result2;
}

console.log("คำตอบ:", fibonacci(6));
// console.log(fibonacci(7)); // 13
// console.log(fibonacci(8)); // 21