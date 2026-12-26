class Solution:
    def minElement(self, nums: List[int]) -> int:
        ans=[]
        for num in nums:
            summ=0
            while num>0:
                summ+=num%10
                num=num//10
            ans.append(summ)
        return min(ans)
