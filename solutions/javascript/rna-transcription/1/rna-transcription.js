//
// This is only a SKELETON file for the 'RNA Transcription' exercise. It's been provided as a
// convenience to get you started writing code faster.
//
const dict = { "G": "C", "C": "G", "T": "A", "A": "U" };
export const toRna = (rna) => {
  return rna.split("").map(r => dict[r]).join("");
};
