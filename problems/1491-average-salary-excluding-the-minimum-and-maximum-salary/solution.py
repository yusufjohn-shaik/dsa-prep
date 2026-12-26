class Solution:
    def average(self, salary: List[int]) -> float:
        maxx=max(salary)
        minn=min(salary)
        salary.remove(maxx)
        salary.remove(minn)
        return (sum(salary)/len(salary))
