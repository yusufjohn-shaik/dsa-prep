class Solution:
    def findValidElements(self, nums: list[int]) -> list[int]:
        n = len(nums)
        result = []
        
        for i in range(n):
            if i == 0 or i == n - 1:
                result.append(nums[i])
                continue
            
            is_greater_left = nums[i] > max(nums[:i])
            is_greater_right = nums[i] > max(nums[i+1:])
            
            if is_greater_left or is_greater_right:
                result.append(nums[i])
                
        return result
