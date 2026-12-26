class Solution:
    def findGCD(self, nums: List[int]) -> int:
        ans=[]
        mi=min(nums)
        ma=max(nums)
        for i in range(1,mi+1):
            if mi%i==0 and ma%i==0:
                ans.append(i)
        return max(ans)
