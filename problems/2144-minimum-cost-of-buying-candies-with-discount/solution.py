class Solution:
    def minimumCost(self, cost: List[int]) -> int:
        l=sorted(cost)
        k=l[::-1]
        c=s=0
        for i in range(len(k)):
            if c<2:
                s+=k[i]
                c+=1
            else:
                c=0
        return s
