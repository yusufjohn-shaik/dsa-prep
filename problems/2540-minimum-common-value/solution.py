class Solution:
    def getCommon(self, nums1: List[int], nums2: List[int]) -> int:
        ans = []
        nums2 = set(nums2)

        for num1 in nums1:
            if num1 in nums2:
                ans.append(num1)

        if len(ans) >= 1:
            return min(ans)
        else:
            return -1
