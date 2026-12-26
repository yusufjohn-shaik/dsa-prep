class Solution:
    def findDuplicate(self, nums: List[int]) -> int:
        seen = len(nums) * [0] 
        for x in nums:
            if seen[x] == 1:
                return x
            seen[x] += 1
