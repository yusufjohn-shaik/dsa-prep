class Solution:
    def countDominantElements(self, nums: list[int]) -> int:
        count=0
        n=len(nums)
        for i in range(len(nums)):
            ne = []
            if i>0 :
                ne.append(nums[i-1])
            if i<n-1:
                ne.append(nums[i+1])
            if not ne or nums[i] * len(ne) >= sum(ne):
                count+=1
        return count
