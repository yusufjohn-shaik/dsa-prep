class Solution {
public:
    int minSwaps(vector<int>& nums) {
        int n = nums.size();
        vector<array<int, 3>> arr;
        for (int i = 0; i < n; i++) {
            int num = nums[i];
            int sum = 0;
            while (num > 0) {
                sum += num % 10;
                num /= 10;
            }
            arr.push_back({sum, nums[i], i});
        }
        sort(arr.begin(), arr.end());
        vector<bool> visited(n, false);
        int swaps = 0;
        for (int i = 0; i < n; i++) {
            if (visited[i] || arr[i][2] == i)
                continue;
            int j = i, cycleLength = 0;
            while (!visited[j]) {
                visited[j] = true;
                j = arr[j][2];
                cycleLength++;
            }
            swaps += cycleLength - 1;
        }
        return swaps;
    }
};
