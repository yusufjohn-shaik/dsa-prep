class Solution {
public:
    static string resultingString(string& s) {
        string t;
        for (char c : s) 
        {
            if (!t.empty() && (abs(t.back() - c) == 1 || abs(t.back() - c) == 25))
                t.pop_back();
            else
                t.push_back(c);
        }
        return t;
    }
};
