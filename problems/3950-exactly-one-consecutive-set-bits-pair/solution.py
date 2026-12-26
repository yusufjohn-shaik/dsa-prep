class Solution:
    def consecutiveSetBits(self, n: int) -> bool:
        bs=bin(n)[2:]
        cp=0
        for i in range(len(bs)-1):
            if bs[i]=='1' and bs[i+1]=='1':
                cp+=1
        return cp==1
