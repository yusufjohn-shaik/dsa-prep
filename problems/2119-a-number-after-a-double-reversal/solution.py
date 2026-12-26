class Solution:
    def isSameAfterReversals(self, num: int) -> bool:
        s = str(num)
        reversed_1 = int(s[::-1])
        
        reversed_2 = int(str(reversed_1)[::-1])
        
        return reversed_2 == num
