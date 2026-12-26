class Solution:
    def sumOfGoodIntegers(self, n: int, k: int) -> int:
        an=[]
        start=max(1,n-k)
        end=n+k
        for x in range(start,end+1):
            if (n&x)==0:
                an.append(x)
        return sum(an)
