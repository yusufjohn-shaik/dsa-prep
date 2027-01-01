class Solution {
public:
    std::vector<int> arrayChange(std::vector<int>& nums, std::vector<vector<int>>& operations) {
        std::unordered_map<int, int> sub;
        for (int i = operations.size() - 1; i >= 0; --i) 
        {
            int oldVal = operations[i][0];
            int newVal = operations[i][1];

            if (sub.count(newVal)) 
            {
                sub[oldVal] = sub[newVal];
            } 
            else 
            {
                sub[oldVal] = newVal;
            }
        }
        for (int i = 0; i < nums.size(); ++i) 
        {
            if (sub.count(nums[i])) 
            {
                nums[i] = sub[nums[i]];
            }
        }
        return nums;
    }
};
