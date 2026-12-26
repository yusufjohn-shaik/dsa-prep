class Solution:
    def minimumSwaps(self, nums: list[int]) -> int:
        zc=sum(1 for x in nums if x!=0)
        swaps=0
        for i in range(zc):
            if nums[i]==0:
                swaps+=1
        return swaps
