class Solution {
public:
    int minimumSumSubarray(vector<int>& nums, int l, int r) {
        int ans=INT_MAX;
        for(int i=l;i<=r;i++)
        {
            int sum=0;
            for(int j=0;j<i;j++)sum+=nums[j];
            if(sum<ans&&sum>0)ans=sum;
            for(int j=i;j<nums.size();j++)
            {
                sum-=nums[j-i];
                sum+=nums[j];
                if(sum<ans&&sum>0)ans=sum;
            }
        }
        if(ans==INT_MAX) return -1;
        return ans;
    }
};
