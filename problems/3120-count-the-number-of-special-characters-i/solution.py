class Solution:
    def numberOfSpecialChars(self, word: str) -> int:
        charset=set(word)
        count=0
        for char in charset:
            if char.islower() and char.upper() in charset:
                count+=1
        return count
