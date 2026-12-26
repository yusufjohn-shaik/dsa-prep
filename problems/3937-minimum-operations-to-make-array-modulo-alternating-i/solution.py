class Solution:
    def minOperations(self, nums: list[int], k: int) -> int:
        n=len(nums)
        ans=float('inf')
        for x in range(k):
            for y in range(k):
                if x==y:
                    continue
                ops=0
                for i in range(n):
                    cur=nums[i]%k
                    target=x if i %2 ==0 else y
 
                    cost=min((cur-target)%k,(target-cur)%k)
                    ops+=cost
                ans=min(ans,ops)
        return ans
