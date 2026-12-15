interface TypeResult {
    result: number;
    permutationArray: number[];
}

function permutation(
    array: number[],
    marking: number[],
    countNumber: number
): TypeResult {
    if (new Set(array).size !== array.length) {
        throw new Error("Array ไม่ควรมีค่าซ้ำกัน");
    }
    if (!Number.isInteger(countNumber) || countNumber < 0 || countNumber > array.length) {
        throw new Error("countNumber ต้องอยู่ระหว่าง 0 ถึงจำนวนสมาชิกใน Array");
    }
    if (new Set(marking).size !== marking.length) {
        throw new Error("marking ไม่ควรมีค่าซ้ำกัน");
    }
    if (marking.length > countNumber) {
        throw new Error("จำนวน marking เกินจำนวนตำแหน่งที่ต้องการ");
    }
    if (!marking.every(num => array.includes(num))) {
        throw new Error("marking ต้องเป็นค่าที่มีอยู่ใน Array");
    }
    const permutationArray: number[] = [...marking];
    const countNumberMarking = countNumber - marking.length;
    const resultArray = array.filter(num => !marking.includes(num));
    const factorial = Array.from(
        { length: resultArray.length },
        (_, i) => i + 1
    ).reduce((total, num) => total * num, 1);
    const factorialLow = Array.from(
        { length: resultArray.length - countNumberMarking },
        (_, i) => i + 1
    ).reduce((total, num) => total * num, 1);
    const result = factorial / factorialLow;
    for (let i = 0; i < countNumberMarking; i++) {
        const randomIndex = Math.floor(Math.random() * resultArray.length);
        const randomValue = resultArray.splice(randomIndex, 1)[0];
        permutationArray.push(randomValue);
    }
    return {
        result,
        permutationArray
    };
}

// Case 1 
const case1Array: number[] = [1, 2, 3, 4, 5, 6, 7, 8];
console.log("Case 1" + JSON.stringify(permutation(case1Array, [], 4)));

// Case 2 
const case2Array: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Case 2" + JSON.stringify(permutation(case2Array, [8, 9], 5)));
