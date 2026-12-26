class Solution:
    def ston(self, a: str) -> str:
        summ = 0
        for d in a:
            summ += int(d)
        return str(summ)
    def digitSum(self, s: str, k: int) -> str:
        if len(s) <= k:
            return s
        parts = [s[i:i+k] for i in range(0, len(s), k)]
        new_s = ""
        for strs in parts:
            new_s += self.ston(strs)
        return self.digitSum(new_s, k)
