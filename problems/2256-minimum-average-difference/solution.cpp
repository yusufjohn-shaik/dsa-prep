class Solution {
public:
    int minimumAverageDifference(const vector<int>& nums) {
        long long pref = 0;
        long long suff = accumulate(nums.begin(), nums.end(), 0LL);
        long long mini = LLONG_MAX;
        int res = 0;
        int n = nums.size();
        for(int i = 0; i < n; i++) {
            pref += nums[i];
            suff -= nums[i];
            int np = i + 1;
            int ns = n - i - 1;
            long long right = 0;
            if(ns > 0)
                right = suff / ns;
            long long diff = abs(pref / np - right);
            if(diff < mini) {
                mini = diff;
                res = i;
            }
        }
        return res;
    }
};
