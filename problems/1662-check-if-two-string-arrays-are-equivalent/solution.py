class Solution:
    def arrayStringsAreEqual(self, word1: List[str], word2: List[str]) -> bool:
        fi="".join(word1)
        se="".join(word2)
        return fi==se
