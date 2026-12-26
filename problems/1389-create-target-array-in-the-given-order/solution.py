class Solution:
    def createTargetArray(self, nums: List[int], index: List[int]) -> List[int]:
        target=[]
        for value,ind in zip(nums,index):
            target.insert(ind,value)
        return target
