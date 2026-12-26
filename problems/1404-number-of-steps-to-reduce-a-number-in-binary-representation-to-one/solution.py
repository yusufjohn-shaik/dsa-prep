class Solution:
    def numSteps(self, s: str) -> int:
        steps = 0
        carry = 0
        
        # Traverse from right to left (ignore first bit)
        for i in range(len(s) - 1, 0, -1):
            bit = int(s[i])
            
            if bit + carry == 1:
                # Odd case → add 1 then divide
                steps += 2
                carry = 1
            else:
                # Even case → just divide
                steps += 1
        
        return steps + carry
