class Solution {
public:
    vector<int> findMissingElements(vector<int>& nums) {
    vector <int> ans;
    int n= nums.size();
    int max = nums[0];
    int min = nums[0];
        for(int i =1 ;i<n; i++)
        {
            if(nums[i]>max)
            {
                max = nums[i];
            }
            if(nums[i]<min)
            {
                min = nums[i];
            }

        }
        for(int i=min;i<=max;i++)
        {
            int count = 0;
            for(int j=0;j<n;j++)
            {
                if(nums[j]==i)
                {
                    count++;
                }

            }
            if(count==0)

            {
                ans.push_back(i);
            }
        }
        return ans;

    }
};
