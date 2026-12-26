class Solution {
public:
    int memo[105][105][205];
    bool solve(vector<vector<char>>& grid, int i, int j, int balance) {
        int m = grid.size();
        int n = grid[0].size();
        if (i >= m || j >= n)
            return false;
        if (grid[i][j] == '(')
            balance++;
        else
            balance--;
        if (balance < 0)
            return false;
        int stepsLeft = (m - 1 - i) + (n - 1 - j);
        if (balance > stepsLeft)
            return false;
        if (i == m - 1 && j == n - 1)
            return balance == 0;
        if (memo[i][j][balance] != -1)
            return memo[i][j][balance];
        bool result = solve(grid, i + 1, j, balance) || solve(grid, i, j + 1, balance);
        return memo[i][j][balance] = result;
    }
    bool hasValidPath(vector<vector<char>>& grid) {
        int m = grid.size();
        int n = grid[0].size();
        if ((m + n - 1) % 2 != 0)
            return false;
        if (grid[0][0] != '(' || grid[m - 1][n - 1] != ')')
            return false;
        memset(memo, -1, sizeof(memo));
        return solve(grid, 0, 0, 0);
    }
};
