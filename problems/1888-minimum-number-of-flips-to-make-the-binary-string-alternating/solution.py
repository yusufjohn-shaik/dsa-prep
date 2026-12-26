class Solution:
    def minFlips(self, s: str) -> int:
        n = len(s)
        s = s + s
        
        alt1 = alt2 = 0
        res = float('inf')
        
        for i in range(len(s)):
            
            if s[i] != '01'[i % 2]:
                alt1 += 1
            if s[i] != '10'[i % 2]:
                alt2 += 1
            
            if i >= n:
                if s[i-n] != '01'[(i-n) % 2]:
                    alt1 -= 1
                if s[i-n] != '10'[(i-n) % 2]:
                    alt2 -= 1
            
            if i >= n-1:
                res = min(res, alt1, alt2)
        
        return res
