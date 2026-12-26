class Solution:
    def minAbsDiff(self, grid: List[List[int]], k: int) -> List[List[int]]:
        m, n = len(grid), len(grid[0])
        ans = [[0] * (n - k + 1) for _ in range(m - k + 1)]
        
        for i in range(m - k + 1):
            for j in range(n - k + 1):
                vals = set()
                
                # collect k x k submatrix
                for x in range(i, i + k):
                    for y in range(j, j + k):
                        vals.add(grid[x][y])
                
                arr = sorted(vals)
                
                # if only one unique element
                if len(arr) <= 1:
                    ans[i][j] = 0
                    continue
                
                # find min absolute difference
                min_diff = float('inf')
                for t in range(len(arr) - 1):
                    min_diff = min(min_diff, arr[t+1] - arr[t])
                
                ans[i][j] = min_diff
        
        return ans
