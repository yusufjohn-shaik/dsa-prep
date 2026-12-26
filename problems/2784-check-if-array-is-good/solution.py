class Solution:
    def isGood(self, nums: List[int]) -> bool:
        n=len(nums)-1
        li=list(range(1,n+1))
        li.append(n)
        if sorted(nums)==sorted(li):
            return True
        else:
            return False
