// \[
// a_n = a_1 + (n-1)d
// \]

interface typeForSequence {
    arrayList: number[],
    seqNumber: number,
}

function findSequence(data: typeForSequence) {
    let isSame: boolean = true;
    let loopHistory: number[] = [];
    let flag: boolean = true;

    for (let i = 0; i < data.arrayList.length; i++) {
        let result: number = 0;
        let resultAVG: number = 0;
        let loopBefore = i != 0 ? i - 1 : i;
        result = data.arrayList[i] - data.arrayList[loopBefore];
        resultAVG = data.arrayList[i] / data.arrayList[loopBefore];
        if (i == 2) {
            if (result != loopHistory[0]) {
                flag = false;
                const firstRatio = data.arrayList[1] / data.arrayList[0];
                if (resultAVG !== firstRatio) {
                    throw new Error("ไม่ใช่ลำดับเรขาคณิต");
                }
                loopHistory.fill(resultAVG);
            } else {
                loopHistory.fill(result);
            }
        } else {
            let resultAll = flag ? result : resultAVG;
            isSame = loopHistory.every(
                (value) => value === resultAll
            );
            if (!isSame) {
                throw new Error("ค่าใน loopHistory ไม่ตรงกับ result");
            }
            if (i != 0) {
                loopHistory.push(flag ? result : resultAVG);
            }
        }
        console.log("loopHistory ", loopHistory);
    }
    const difference = flag ? data.arrayList[1] - data.arrayList[0]
        : data.arrayList[1] / data.arrayList[0];

    const result = flag ?
        data.arrayList[0] + ((difference * data.seqNumber) + (difference * -1)) :
        data.arrayList[0] * (difference ** (data.seqNumber - 1));

    return result;
}

// case 1
const valueCase1: typeForSequence = {
    arrayList: [4, 8, 12, 16, 20],
    seqNumber: 50
}
console.log("Case 1", findSequence(valueCase1));

//case 2
const valueCase2: typeForSequence = {
    arrayList: [200, 190, 180, 170, 160],
    seqNumber: 30
}
console.log("Case 2", findSequence(valueCase2));

// case 3
const valueCase3: typeForSequence = {
    arrayList: [3, 9, 27, 81, 243],
    seqNumber: 8
}
console.log("Case 3", findSequence(valueCase3));

//case 4
const valueCase4: typeForSequence = {
    arrayList: [5, 10, 20, 40, 80],
    seqNumber: 12
}
console.log("Case 4", findSequence(valueCase4));

// case 5
const valueCase5: typeForSequence = {
    arrayList: [100, 50, 25, 12.5, 6.25],
    seqNumber: 10
}
console.log("Case 5", findSequence(valueCase5));

// case 6
const valueCase6: typeForSequence = {
    arrayList: [7, 12, 17, 22, 27],
    seqNumber: 1000000
}
console.log("Case 6", findSequence(valueCase6));

// case 7
const valueCase7: typeForSequence = {
    arrayList: [1, 2, 8, 10, 7],
    seqNumber: 10
}
console.log("Case 7", findSequence(valueCase7));

// const valueCase8: typeForSequence = {
//     arrayList: [2, 4, 8, 12],
//     seqNumber: 10
// };
// console.log("Case 8", findSequence(valueCase8));

// const valueCase9: typeForSequence = {
//     arrayList: [1, 2, 4, 6, 8],
//     seqNumber: 10
// };
// console.log("Case 9", findSequence(valueCase9));
