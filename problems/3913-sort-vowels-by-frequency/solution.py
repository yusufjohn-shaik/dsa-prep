class Solution:
    def sortVowels(self, s: str) -> str:
        vowels=set('aeiou')
        v=[ch for ch in s if ch in vowels]
        freq={}
        for ch in v:
            if ch not in freq:
                freq[ch]=0
            freq[ch]+=1
        order =[]
        for ch in v:
            if ch not in order:
                order.append(ch)
        first = {}
        for i ,ch in enumerate(s):
            if ch in vowels and ch not in first:
                first[ch]=i
        v.sort(key=lambda ch:(-freq[ch],first[ch]))
        res=list(s)
        i=0
        for j in range(len(res)):
            if res[j] in vowels:
                res[j]=v[i]
                i+=1
        return "".join(res)
