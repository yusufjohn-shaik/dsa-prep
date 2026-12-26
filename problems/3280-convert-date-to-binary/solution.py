class Solution:
    def convertDateToBinary(self, date: str) -> str:
        parts=date.split('-')
        bi_pa=[f"{int(x):b}"for x in parts]
        return "-".join(bi_pa)
