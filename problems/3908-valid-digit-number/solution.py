class Solution:
    def validDigit(self, n: int, x: int) -> bool:
        s=str(n)
        x=str(x)
        return (x in s) and (s[0]!=x)
