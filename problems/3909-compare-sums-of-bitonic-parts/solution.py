class Solution:
    def compareBitonicSums(self, nums: list[int]) -> int:
        peak=nums.index(max(nums))
        a=sum(nums[:peak+1])
        d=sum(nums[peak:])
        if a>d:
            return 0
        elif d>a:
            return 1
        else:
            return -1
