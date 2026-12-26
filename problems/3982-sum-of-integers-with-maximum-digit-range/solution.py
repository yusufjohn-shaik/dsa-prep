class Solution:
    def maxDigitRange(self, nums: list[int]) -> int:
        dr=lambda n:int(max(str(n)))-int(min(str(n)))
        max_r=dr(max(nums,key=dr))
        return sum(n for n in nums if dr(n) == max_r)
