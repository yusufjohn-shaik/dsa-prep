class Solution:
    def sortPeople(self, names: List[str], heights: List[int]) -> List[str]:
        hton={}
        for i in range(len(names)):
            hton[heights[i]]=names[i]
        heights.sort(reverse=True)
        result=[]
        for h in heights:
            result.append(hton[h])
        return result
