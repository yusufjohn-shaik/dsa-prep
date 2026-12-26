class Solution:
    def getBiggestThree(self, grid: List[List[int]]) -> List[int]:
        m, n = len(grid), len(grid[0])
        res = set()

        for r in range(m):
            for c in range(n):

                # area 0 rhombus
                res.add(grid[r][c])

                k = 1
                while r-k >= 0 and r+k < m and c-k >= 0 and c+k < n:
                    total = 0

                    # top -> right
                    x, y = r-k, c
                    for _ in range(k):
                        total += grid[x][y]
                        x += 1
                        y += 1

                    # right -> bottom
                    for _ in range(k):
                        total += grid[x][y]
                        x += 1
                        y -= 1

                    # bottom -> left
                    for _ in range(k):
                        total += grid[x][y]
                        x -= 1
                        y -= 1

                    # left -> top
                    for _ in range(k):
                        total += grid[x][y]
                        x -= 1
                        y += 1

                    res.add(total)
                    k += 1

        return sorted(res, reverse=True)[:3]
