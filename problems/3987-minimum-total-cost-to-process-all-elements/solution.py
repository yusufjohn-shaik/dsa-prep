class Solution:
    def minimumCost(self, nums: list[int], k: int) -> int:
        mod=10**9+7
        resource=k
        ops=0
        cost=0
        for x in nums:
            if resource<x:
                need=x-resource
                t=(need+k-1)//k
                cost=(cost+ops*t+t*(t+1)//2)%mod
                ops+=t
                resource+=t*k
            resource-=x
        return cost%mod
