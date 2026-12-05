//
// This is only a SKELETON file for the 'Prime Factors' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const primeFactors = (number) => {
  const result = [];
  let x = 2;
  while (number > 1) {
    if (number % x == 0) {
      result.push(x);
      number /= x;
    }
    else {
      x++;
    }
  }
  return result;
};
