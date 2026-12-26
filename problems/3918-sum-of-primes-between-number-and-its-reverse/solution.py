class Solution:
    def sumOfPrimesInRange(self, n: int) -> int:
        psum=0
        s=str(n)
        rev=int(s[::-1])
        start=min(n,rev)
        end=max(n,rev)
        def prime(num):
            if num <2 :
                return False
            for i in range(2,int(num**0.5)+1):
                if num%i==0:
                    return False
            return True
        for i in range(start,end+1):
            if prime(i):
                psum+=i
        return psum
