class Solution:
    def findTheString(self, lcp):
        n = len(lcp)
        res = [''] * n
        
        # Step 1: Assign characters greedily
        cur_char = 'a'
        
        for i in range(n):
            if res[i] == '':
                if cur_char > 'z':
                    return ""
                
                res[i] = cur_char
                
                # Assign same char to all j where lcp[i][j] > 0
                for j in range(i + 1, n):
                    if lcp[i][j] > 0:
                        res[j] = cur_char
                
                cur_char = chr(ord(cur_char) + 1)
        
        # Step 2: Validate LCP matrix
        # Build actual LCP from constructed string
        dp = [[0] * (n + 1) for _ in range(n + 1)]
        
        for i in range(n - 1, -1, -1):
            for j in range(n - 1, -1, -1):
                if res[i] == res[j]:
                    dp[i][j] = dp[i + 1][j + 1] + 1
                else:
                    dp[i][j] = 0
        
        # Compare matrices
        for i in range(n):
            for j in range(n):
                if dp[i][j] != lcp[i][j]:
                    return ""
        
        return "".join(res)
