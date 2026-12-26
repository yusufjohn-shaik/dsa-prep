class Solution:
    def thirdMax(self, nums: List[int]) -> int:
        a=set(nums)
        if len(a)<3:
            return max(nums)
        else:
            m1=max(a)
            a.remove(m1)
            m2=max(a)
            a.remove(m2)
            return max(a)
