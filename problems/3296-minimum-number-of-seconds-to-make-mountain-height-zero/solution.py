import math
from typing import List

class Solution:
    def minNumberOfSeconds(self, mountainHeight: int, workerTimes: List[int]) -> int:
        
        def canFinish(T):
            total = 0
            
            for t in workerTimes:
                k = T // t
                x = int((math.sqrt(1 + 8*k) - 1) // 2)
                total += x
                
                if total >= mountainHeight:
                    return True
            
            return False
        
        left = 1
        right = max(workerTimes) * mountainHeight * (mountainHeight + 1) // 2
        
        ans = right
        
        while left <= right:
            mid = (left + right) // 2
            
            if canFinish(mid):
                ans = mid
                right = mid - 1
            else:
                left = mid + 1
        
        return ans
