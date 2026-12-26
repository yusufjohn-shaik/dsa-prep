class Solution:
    def minOperations(self, nums: list[int]) -> int:
        n=len(nums)
        if n<3:
            return -1
        INF = 10**9
        M = max(nums) + n
        def build(arr):
            prev = [INF] + [abs(arr[0] - v) for v in range(1,M+1)]
            rows = [prev]
            for i in range(1,len(arr)):
                cur = [INF] * (M+1)
                m = INF
                for v in range(1,M+1):
                    if m<INF:
                        cur[v] = abs(arr[i] - v) + m
                    if prev[v] < m:
                        m = prev[v]
                rows.append(cur)
                prev = cur 
            return rows
        l = build(nums)
        r = build(nums[::-1])
        best = INF
        for p in range(1,n-1):
            left = l[p]
            right = r[n-1-p]
            x = nums[p]
            for v in range(1,M+1):
                if left[v] < INF and right[v] < INF:
                    cost = left[v] + right[v] - abs(x-v)
                    if cost<best:
                        best = cost 
        return best if best < INF else -1
