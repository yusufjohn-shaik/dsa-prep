class Solution:
    def reverseWords(self, s: str) -> str:
        tmp = " ".join([x[::-1] for x in s.split(" ")])
        return tmp
