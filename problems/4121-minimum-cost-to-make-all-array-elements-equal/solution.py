class Solution:
    def minCost(self, nums: list[int]) -> int:
        n=len(nums)
        best = float('inf')
        i=0
        while i<n:
            j=i
            while j+1 < n and nums[j+1] == nums [i]:
                j+=1
            if i<=n-2 and j>=1:
                best = min(best,(i+n-1-j) * nums[i])
            i=j+1
        return best
