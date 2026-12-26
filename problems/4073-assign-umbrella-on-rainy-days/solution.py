class Solution:
    def assignUmbrella(self, rain: list[int]) -> list[str]:
        n=len(rain)
        alice=0
        bob=0
        res=[]
        for i in range(len(rain)):
            if rain[i]==0:
                res.append('None')
            else:
                if i<n-1 and rain[i+1] == 1:
                    if alice<=bob:
                        res.append('Alice')
                        alice+=1
                    else:
                        res.append('Bob')
                        bob+=1
                else:
                    res.append('Bob')
                    bob+=1
        return res
