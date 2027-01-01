class Solution:
    def minCost(self, nums: list[int]) -> int:
        n=len(nums)
        total = nums[0] +nums[n-1]
        middle = nums[1:n-1]
        ns=0
        nc=0
        for x in middle:
            if x<0:
                ns+=x
                nc+=1
        total += ns
        if nc % 2 == 1:
            total += min(abs(x) for x in middle)
        return total
