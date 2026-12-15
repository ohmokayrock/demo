// [a_n=an^2+bn+c]

interface typeForSequence {
    arrayList: number[],
    seqNumber: number,
}
// [3, 12, 27, 48, 75]
// หา B
// | สิ่งที่ทำ            | ฝั่ง Array   | ฝั่งสูตร |
// | ผลต่างรอบแรก คู่ที่ 1 | (12-3=9)   | ((4*3+2b+c)-(a+b+c)=3a+b) |
// | ผลต่างรอบแรก คู่ที่ 2 | (27-12=15) | ((9a+3b+c)-(4a+2b+c)=5a+b) |
// | ผลต่างรอบที่สอง | (15-9=6) | ((5a+b)-(3a+b)=2a) |

function findValueA(round: number, roundBefore: number) {
    let a = round ** 2;
    let b = round;
    let c = 1;
    return (a - 1) + (b - 1) + (c - 1);
}

function findSequence(data: typeForSequence) {
    let isSame: boolean = true;
    let loopHistory: number[] = [];
    let flag: boolean = true;
    // 2 ลูป รอบแรก หาความต่างก่อน
    for (let i = 0; i < data.arrayList.length; i++) {
        let result: number = 0;
        let loopBefore = i != 0 ? i - 1 : i;
        result = data.arrayList[i] - data.arrayList[loopBefore];

    }


    // return result;
}

// case 1
const valueCase1: typeForSequence = {
    arrayList: [3, 12, 27, 48, 75],
    seqNumber: 6
}
console.log("Case 1", findSequence(valueCase1));
