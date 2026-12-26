class Solution:
    def mapWordWeights(self, words: List[str], weights: List[int]) -> str:
        new=[]
        for word in words:
            ans=0
            for alph in word:
                idx=(ord(alph)-96)
                ans+=weights[idx-1]
    
            new.append(chr(122-(ans%26)))
        return "".join(new)
