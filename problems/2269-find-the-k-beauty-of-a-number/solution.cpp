class Solution {
public:
    int divisorSubstrings(int num, int k) 
    {
        string a = to_string(num);
        int count=0;
        for(int i=0;i+k<=a.length();i++)
        {
            int res = stoi(a.substr(i,k));
            if(res!=0 && (num%res==0))
            {
                count++;
            }
        }
        return count;
    }
};
