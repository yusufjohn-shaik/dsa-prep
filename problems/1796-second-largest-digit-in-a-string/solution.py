class Solution:
    def secondHighest(self, s: str) -> int:
        l=[]
        for d in s:
            if d.isdigit():
                l.append(int(d))
        l=list(set(l))
        if len(l) < 2:
            return -1
        maxx=max(l)
        l.remove(maxx)
        return max(l)
