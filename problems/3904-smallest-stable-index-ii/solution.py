class Solution:
    def firstStableIndex(self, nums: list[int], k: int) -> int:
        n=len(nums)
        if n==0:
            return -1
        maxx=[0]*n
        minn=[0]*n
        maxx[0]=nums[0]
        for i in range(1,n):
            maxx[i]=max(maxx[i-1],nums[i])
        minn[n-1]=nums[n-1]
        for i in range(n-2,-1,-1):
            minn[i]=min(minn[i+1],nums[i])
        for i in range(n):
            if maxx[i]-minn[i]<=k:
                return i
        return -1
