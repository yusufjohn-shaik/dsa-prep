class Solution {
public:
    int minRotations(string s) {
        int sum =0;
        int tg=0;
        for(int i=0;i<s.size();i++)
        {
            int ne=s[i]-'0';
            int nd=abs(tg-ne);
            int cd=10-nd;
            sum+=min(cd,nd);
            tg=ne;
        }
        return sum;
    }
};
//tg=target
//ne=next element
//nd=normal distance
//cd=circular distance
