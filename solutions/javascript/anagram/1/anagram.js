//
// This is only a SKELETON file for the 'Anagram' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const findAnagrams = (w, l) => {
    const sorter = s => s.toLowerCase().split('').toSorted().join('');
    return l.filter(s => sorter(s) == sorter(w) && s.toLowerCase() != w.toLowerCase());
};
