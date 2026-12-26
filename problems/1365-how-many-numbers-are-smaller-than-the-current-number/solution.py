class Solution:
    def smallerNumbersThanCurrent(self, nums: List[int]) -> List[int]:
        count=[]
        for i in range(len(nums)):
            c=0
            for num in nums:
                if num<nums[i]:
                    c+=1
            count.append(c)
        return count
