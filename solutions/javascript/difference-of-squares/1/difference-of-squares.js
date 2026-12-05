//
// This is only a SKELETON file for the 'Difference Of Squares' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class Squares {
    constructor(n) {
        this.n = n;
    }
    get sumOfSquares() {
        return [...new Array(this.n + 1).keys()]
            .reduce((a, c) => a + (c ** 2), 0);
    }
    get squareOfSum() {
        return [...new Array(this.n + 1).keys()]
            .reduce((a, c) => a + c, 0) ** 2;
    }
    get difference() {
        return this.squareOfSum - this.sumOfSquares;
    }
}
