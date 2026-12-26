class Solution:
    def canPartitionGrid(self, grid):
        m, n = len(grid), len(grid[0])
        
        # Total sum
        total = sum(sum(row) for row in grid)
        
        # If odd, impossible
        if total % 2 != 0:
            return False
        
        target = total // 2
        
        # Try horizontal cuts
        prefix = 0
        for i in range(m - 1):  # cut after row i
            prefix += sum(grid[i])
            if prefix == target:
                return True
        
        # Try vertical cuts
        col_sums = [0] * n
        for j in range(n):
            for i in range(m):
                col_sums[j] += grid[i][j]
        
        prefix = 0
        for j in range(n - 1):  # cut after column j
            prefix += col_sums[j]
            if prefix == target:
                return True
        
        return False
