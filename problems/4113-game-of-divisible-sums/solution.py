class Solution:
    def maxDifference(self, nums: list[int]) -> int:
        n=len(nums)
        dp=[0]*(n+2)
        for i in range(n-1,-1,-1):
            s=nums[i]
            if s%3==0:
                one = s-dp[i+1]
            else:
                one = s+dp[i+1]
            best=one
            if i+1<n:
                s=nums[i]+nums[i+1]
                if s%3==0:
                    two=s-dp[i+2]
                else:
                    two=s+dp[i+2]
                best=max(best,two)
            dp[i]=best
        return dp[0]
