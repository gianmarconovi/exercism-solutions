//
// This is only a SKELETON file for the 'Say' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

const ONES = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
];
const TENS = [
  '',
  '',
  'twenty',
  'thirty',
  'forty',
  'fifty',
  'sixty',
  'seventy',
  'eighty',
  'ninety',
];
const SCALES = ['', 'thousand', 'million', 'billion'];
const convertBelowThousand = (num) => {
  const parts = [];
  const hundreds = Math.floor(num / 100);
  const remainder = num % 100;
  if (hundreds > 0) {
    parts.push(`${ONES.at(hundreds)} hundred`);
  }
  if (remainder > 0) {
    if (remainder < 20) {
      parts.push(ONES.at(remainder));
    } else {
      const tenDigit = Math.floor(remainder / 10);
      const oneDigit = remainder % 10;
      const tenWord = TENS.at(tenDigit);
      parts.push(oneDigit > 0 ? `${tenWord}-${ONES.at(oneDigit)}` : tenWord);
    }
  }
  return parts.join(' ');
};
export const say = (n) => {
  if (n < 0 || n > 999999999999) {
    throw new Error('Number must be between 0 and 999,999,999,999.');
  }
  if (n === 0) {
    return 'zero';
  }
  const chunks = [];
  let remaining = n;
  let scaleIndex = 0;
  while (remaining > 0) {
    const chunk = remaining % 1000;
    if (chunk > 0) {
      const chunkWords = convertBelowThousand(chunk);
      const scaleName = SCALES.at(scaleIndex);
      chunks.unshift(scaleName ? `${chunkWords} ${scaleName}` : chunkWords);
    }
    remaining = Math.floor(remaining / 1000);
    scaleIndex += 1;
  }
  return chunks.join(' ');
};
