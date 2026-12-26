class Solution:
    def getHappyString(self, n: int, k: int) -> str:
        count = 0
        ans = ""

        def backtrack(s):
            nonlocal count, ans

            if len(s) == n:
                count += 1
                if count == k:
                    ans = s
                return

            for ch in ['a','b','c']:
                if not s or s[-1] != ch:
                    backtrack(s + ch)
                if ans:
                    return

        backtrack("")
        return ans
