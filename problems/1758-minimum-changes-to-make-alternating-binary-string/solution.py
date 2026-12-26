class Solution:
    def minOperations(self, s: str) -> int:
        count0 = 0  # Start with '0'
        count1 = 0  # Start with '1'
        
        for i in range(len(s)):
            # Expected if starting with '0'
            if s[i] != ('0' if i % 2 == 0 else '1'):
                count0 += 1
                
            # Expected if starting with '1'
            if s[i] != ('1' if i % 2 == 0 else '0'):
                count1 += 1
        
        return min(count0, count1)
