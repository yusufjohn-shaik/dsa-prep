class Solution:
    def missingInteger(self, nums: List[int]) -> int:
        s_m = nums[0]
        
        for i in range(1, len(nums)):
            if nums[i] == nums[i - 1] + 1:
                s_m += nums[i]
            else:
                break

        
        num_set = set(nums)  
        while s_m in num_set:
            s_m += 1
            
        return s_m
