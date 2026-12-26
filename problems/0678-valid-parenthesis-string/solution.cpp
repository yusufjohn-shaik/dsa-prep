class Solution {
public:
    bool checkValidString(string s) {
        int high=0;
        int low=0;
        for(char ch:s)
        {
            if(ch=='(')
            {
                high++;
                low++;
            }
            else if(ch==')')
            {
                high--;
                low--;
            }
            else
            {
                low--;
                high++;
            }
            if(high<0)
            {
                return false;
            }
            low=max(0,low);
        }
        return low==0;
    }
};
