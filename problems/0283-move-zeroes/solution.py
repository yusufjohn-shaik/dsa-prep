class Solution:
    def moveZeroes(self, nums: list[int]) -> None:
        """
        Do not return anything, modify nums in-place instead.
        """
        res=[]
        for num in nums:
            if num!=0:
                res.append(num)
        while(len(nums)>len(res)):
            res.append(0)
        for i in range(len(nums)):
            nums[i]=res[i]
