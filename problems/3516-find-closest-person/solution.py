class Solution:
    def findClosest(self, x: int, y: int, z: int) -> int:
        x_distance = abs(x - z)
        y_distance = abs(y - z)

        if x_distance == y_distance:
            return 0
        
        return 1 if x_distance < y_distance else 2
