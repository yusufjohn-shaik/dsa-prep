class Solution {
public:
    int firstMatchingIndex(string s) {
        int mi=INT_MAX;
        int n=s.size();
        for(int i=0;i<s.length();i++)
        {
            if(s[i]==s[n-i-1])
            {
                mi=min(mi,i);
            }
        }
        if (mi!=INT_MAX) return mi;
        else return -1;
    }
};
