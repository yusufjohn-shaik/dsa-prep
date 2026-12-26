class Solution:
    def smallestEvenMultiple(self, n: int) -> int:
        c=[]
        for i in range(1,(2*n)+1):
            if i%n==0 and i%2==0:
                c.append(i)
        return min(c)
