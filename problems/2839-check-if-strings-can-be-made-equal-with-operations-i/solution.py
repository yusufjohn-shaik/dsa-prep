class Solution:
    def canBeEqual(self, s1: str, s2: str) -> bool:
        # even indices
        s1_even = [s1[0], s1[2]]
        s2_even = [s2[0], s2[2]]
        
        # odd indices
        s1_odd = [s1[1], s1[3]]
        s2_odd = [s2[1], s2[3]]
        
        return sorted(s1_even) == sorted(s2_even) and \
               sorted(s1_odd) == sorted(s2_odd)
