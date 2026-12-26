class Solution:
    def minRange(self, a: int, b: int, c: int) -> int:
        start = tuple(sorted((a,b,c)))
        def r(t):
            return max(t)-min(t)
        best = r(start)
        seen = {start}
        front = [start]
        for _ in range(8):
            nxt = []
            for x,y,z in front:
                for t in ((y+z,y,z),
                         (x,x+z,z),
                        (x,y,x+y),):
                    s=tuple(sorted(t))
                    if s not in seen:
                        seen.add(s)
                        nxt.append(s)
                        best = min(best,r(s))
            front = nxt
        return best
