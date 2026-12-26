class Solution:
    def getSneakyNumbers(self, nums: List[int]) -> List[int]:
        seen=set()
        a=[]
        for num in nums:
            if num in seen:
                a.append(num)
            else:
                seen.add(num)
        return a
