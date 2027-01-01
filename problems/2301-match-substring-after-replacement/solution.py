from collections import defaultdict
class Solution:
    def matchReplacement(self, s, sub, mappings):
        d = defaultdict(set)
        for a, b in mappings:
            d[a].add(b)
        return any(all(s[i+j] == c or s[i+j] in d[c]
                       for j, c in enumerate(sub))
                   for i in range(len(s)-len(sub)+1))
