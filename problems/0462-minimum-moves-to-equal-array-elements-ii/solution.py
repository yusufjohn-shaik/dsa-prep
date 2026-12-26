class Solution:
    def minMoves2(self, nums: List[int]) -> int:
        l=len(nums)
        nums.sort()
        mid=nums[l//2]
        r=0
        for i in nums:
            r+=abs(i-mid)
        return r
