class Solution:
    def numJewelsInStones(self, jewels: str, stones: str) -> int:
        js=set(jewels)
        count=0
        for s in stones:
            if s in js:
                count+=1
        return count
