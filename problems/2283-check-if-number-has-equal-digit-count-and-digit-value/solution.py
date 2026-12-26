class Solution:
    def digitCount(self, num: str) -> bool:
        r=True
        for i in range(len(num)):
            if num.count(str(i))!=int(num[i]):
                r=False
        return r
