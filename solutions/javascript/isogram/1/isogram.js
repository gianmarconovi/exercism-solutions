//
// This is only a SKELETON file for the 'Isogram' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const isIsogram = (s) => {
    return new Set(s
                 .replace(/ |-/, '')
                 .toLowerCase()
                 .split(''))
    .size == s.replace(/ |-/, '')
    .length;
};
