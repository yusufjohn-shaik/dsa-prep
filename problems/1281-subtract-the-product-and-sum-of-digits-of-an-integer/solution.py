class Solution:
    def subtractProductAndSum(self, n: int) -> int:
        a=str(n)
        summ=0
        prod=1
        for num in a:
            digit=int(num)
            summ+=digit
            prod*=digit
        return prod-summ
