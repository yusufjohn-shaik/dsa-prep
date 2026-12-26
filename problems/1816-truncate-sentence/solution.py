class Solution:
    def truncateSentence(self, s: str, k: int) -> str:
        li=[]
        l=s.split()
        for i in range(k):
            li.append(l[i])
        return " ".join(li)
