class Solution:
    def countDigits(self, num: int) -> int:
        count=0
        for nums in str(num):
            digit=int(nums)
            if num%digit==0:
                count+=1
        return count
