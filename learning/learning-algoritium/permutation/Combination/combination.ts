interface TypeResult {
    result: number;
    combinationArray: number[][];
}

function combination(
    numbers: number[],
    countNumber: number
): TypeResult {

    if (new Set(numbers).size !== numbers.length) {
        throw new Error("Array ห้ามมีค่าซ้ำกัน");
    }

    if (!Number.isInteger(countNumber) || countNumber < 0 || countNumber > numbers.length) {
        throw new Error("countNumber ไม่ถูกต้อง");
    }

    const combinationArray: number[][] = [];

    function generate(startIndex: number, currentGroup: number[]) {
        if (currentGroup.length === countNumber) {
            combinationArray.push([...currentGroup]);
            console.log("Push " + combinationArray);
            return;
        }
        // [1, 2, 3, 4, 5, 6, 7, 8]
        for (let i = startIndex; i < numbers.length; i++) {
            console.log("startIndex " + startIndex);
            currentGroup.push(numbers[i]); // i = 0 value =1
            console.log("round " + i + " : " + currentGroup);
            generate(i + 1, currentGroup);
            // console.log("test " + i + " : " + currentGroup);
            currentGroup.pop();
            console.log("END  ");
            // console.log("round " + i + " : " + currentGroup);
        }
    }
    generate(0, []);

    // console.log(combinationArray);
    const factorial = (n: number): number => {
        let result = 1;

        for (let i = 2; i <= n; i++) {
            result *= i;
        }

        return result;
    };

    const n = numbers.length;
    const r = countNumber;
    const result = factorial(n) /
        (factorial(r) * factorial(n - r));
    return {
        result,
        combinationArray
    };
}

// Case 1
const numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8];

console.log(
    JSON.stringify(combination(numbers, 3))
);