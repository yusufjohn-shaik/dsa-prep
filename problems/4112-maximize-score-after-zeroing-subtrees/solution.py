class Solution:
    def maxScore(self, parent: list[int], op: list[int], score: list[int]) -> int:
        n=len(parent)
        adj=[[]for _ in range(n)]
        for i in range(1,n):
            adj[parent[i]].append(i)
        order=[0]
        for u in order:
            for v in adj[u]:
                order.append(v)
        dp=[0]*n
        for u in reversed(order):
            if not adj[u]:
                dp[u]=score[u]
                continue
            total=0
            mn=float('inf')
            for v in adj[u]:
                total+=dp[v]
                mn=min(mn,dp[v])
            if op[u]==1:
                dp[u]=score[u]+total-mn
            else:
                dp[u]=score[u]+total-min(0,mn)
        return dp[0]
