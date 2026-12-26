class Solution:
    def maxFreqSum(self, s: str) -> int:
        check = set(s)
        consonant = 0
        vowels = 0

        for letter in check:
            if letter in "aeiou":
                vowels = max(vowels, s.count(letter))
            else:
                consonant = max(consonant, s.count(letter))

        return consonant + vowels
