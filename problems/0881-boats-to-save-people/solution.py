import numpy as np
class Solution:
    def numRescueBoats(self, people: List[int], limit: int) -> int:
        a=np.array(people)
        a=np.sort(a)
        boats = 0
        left, right = 0, len(people) - 1
        while left <= right:
            if a[left] + a[right] <= limit:
                left += 1
            right -= 1
            boats += 1
        return boats
