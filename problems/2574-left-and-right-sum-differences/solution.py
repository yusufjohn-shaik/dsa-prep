class Solution:
    def leftRightDifference(self, nums: List[int]) -> List[int]:
        lsum = 0
        rsum = sum(nums)
        ans = []
        for num in nums:
            rsum -= num
            ans.append(abs(lsum - rsum))
            lsum += num
        return ans
