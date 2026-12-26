class Solution:
    def minEnergy(self, n: int, brightness: int, intervals: list[list[int]]) -> int:
        intervals.sort()
        total=0
        l,r=intervals[0]
        for nl,nr in intervals[1:]:
            if nl<=r+1:
                r=max(r,nr)
            else:
                total+=r-l+1
                l,r=nl,nr
        total+=r-l+1
        bulbs=(brightness+2)//3
        return bulbs*total
