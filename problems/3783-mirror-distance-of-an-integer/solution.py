class Solution:
    def mirrorDistance(self, n: int) -> int:
        a=str(n)
        r=a[::-1]
        i=int(r)
        return abs(n-i)
