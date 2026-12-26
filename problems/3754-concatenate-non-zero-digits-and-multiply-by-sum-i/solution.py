class Solution:
    def sumAndMultiply(self, n: int) -> int:
        x=0
        sum=0
        digits=[i for i in str(n)]
        for digit in digits:
            if int(digit)!=0:
                sum+=int(digit)
                x=(x*10)+int(digit)
        return sum*x
