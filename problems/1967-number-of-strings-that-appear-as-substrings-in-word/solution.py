class Solution:
    def numOfStrings(self, patterns: List[str], word: str) -> int:
        count=0
        for wo in patterns:
            if wo in word:
                count+=1
        return count
