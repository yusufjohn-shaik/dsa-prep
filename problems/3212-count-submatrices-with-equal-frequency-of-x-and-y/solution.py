from typing import List

class Solution:
    def numberOfSubmatrices(self, grid: List[List[str]]) -> int:
        m, n = len(grid), len(grid[0])
        
        ans = 0
        
        # Column-wise prefix tracking
        col_sum = [0] * n   # stores sum (X=+1, Y=-1)
        col_x   = [0] * n   # stores count of X
        
        for i in range(m):
            row_sum = 0
            row_x = 0
            
            for j in range(n):
                if grid[i][j] == 'X':
                    val = 1
                    x = 1
                elif grid[i][j] == 'Y':
                    val = -1
                    x = 0
                else:
                    val = 0
                    x = 0
                
                # update column prefix
                col_sum[j] += val
                col_x[j] += x
                
                # build submatrix (0,0) → (i,j)
                row_sum += col_sum[j]
                row_x += col_x[j]
                
                # check conditions
                if row_sum == 0 and row_x > 0:
                    ans += 1
        
        return ans
