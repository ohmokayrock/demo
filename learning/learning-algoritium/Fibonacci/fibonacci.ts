// \[
// F(n)=F(n-1)+F(n-2)
// \]

function fibonacci(data: number[], seq: number) {
    let seq1 = seq - 1;
    let seq2 = seq - 2;
    const result: number = data[seq1] + data[seq2];
    return result;
}

const test: number[] = [0, 1, 8, 10, 9, 7, 8, 13, 21, 34];
console.log(fibonacci(test, 5));