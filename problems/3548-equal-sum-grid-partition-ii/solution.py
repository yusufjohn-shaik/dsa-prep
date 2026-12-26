from collections import Counter

class Solution:
    def canPartitionGrid(self, grid):
        m, n = len(grid), len(grid[0])
        total = sum(sum(row) for row in grid)

        # ------------------ HORIZONTAL ------------------
        top_counter = Counter()
        bottom_counter = Counter()

        for row in grid:
            bottom_counter.update(row)

        top_sum = 0

        for i in range(m - 1):
            for val in grid[i]:
                top_sum += val
                top_counter[val] += 1
                bottom_counter[val] -= 1
                if bottom_counter[val] == 0:
                    del bottom_counter[val]

            bottom_sum = total - top_sum
            diff = abs(top_sum - bottom_sum)

            if diff == 0:
                return True

            if top_sum > bottom_sum:
                if self.valid_remove(top_counter, grid, 0, i, True, diff):
                    return True
            else:
                if self.valid_remove(bottom_counter, grid, i+1, m-1, True, diff):
                    return True

        # ------------------ VERTICAL ------------------
        left_counter = Counter()
        right_counter = Counter()

        for j in range(n):
            for i in range(m):
                right_counter[grid[i][j]] += 1

        left_sum = 0

        for j in range(n - 1):
            for i in range(m):
                val = grid[i][j]
                left_sum += val
                left_counter[val] += 1
                right_counter[val] -= 1
                if right_counter[val] == 0:
                    del right_counter[val]

            right_sum = total - left_sum
            diff = abs(left_sum - right_sum)

            if diff == 0:
                return True

            if left_sum > right_sum:
                if self.valid_remove(left_counter, grid, 0, j, False, diff):
                    return True
            else:
                if self.valid_remove(right_counter, grid, j+1, n-1, False, diff):
                    return True

        return False

    # ------------------ OPTIMIZED CHECK ------------------
    def valid_remove(self, counter, grid, start, end, is_horizontal, diff):
        # if diff not present → impossible
        if diff not in counter:
            return False

        if is_horizontal:
            rows = end - start + 1
            cols = len(grid[0])

            # 2D → safe
            if rows > 1 and cols > 1:
                return True

            # 1 row → check edges
            if rows == 1:
                row = grid[start]
                return row[0] == diff or row[-1] == diff

            # 1 column
            if cols == 1:
                return grid[start][0] == diff or grid[end][0] == diff

        else:
            rows = len(grid)
            cols = end - start + 1

            # 2D → safe
            if rows > 1 and cols > 1:
                return True

            # 1 column → check edges
            if cols == 1:
                return grid[0][start] == diff or grid[-1][start] == diff

            # 1 row
            if rows == 1:
                row = grid[0]
                return row[start] == diff or row[end] == diff

        return False
