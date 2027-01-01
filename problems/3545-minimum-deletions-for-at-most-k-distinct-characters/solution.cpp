class Solution {
public:
    int minDeletion(string s, int k) {
        vector<int> f(26);
        for (char &i : s) f[i-'a']++;
        vector<int> a;
        for (int i = 0; i < 26; i++) if (f[i]) a.push_back(f[i]);
        sort(a.begin(), a.end());
        int ans = 0, cnt = a.size(), i = 0;
        while (cnt > k) {
            ans += a[i];
            i++;
            cnt--;
        }
        return ans;
    }
};
