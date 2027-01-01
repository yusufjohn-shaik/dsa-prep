class Solution:
    def earliestActivationTimes(self, n: int, edges: list[list[int]], requiredSignals: list[int]) -> list[int]:
        graph = [[]for _ in range(n)]
        for u,v,d in edges:
            graph[u].append((v,d))
        ans = [-1] * n 
        received = [0] *n
        heap = [(0,0,True)]
        while heap:
            t,node,is_act = heapq.heappop(heap)
            if ans[node]!=-1:
                continue
            if is_act:
                ans[node] = t
                for v,d in graph[node]:
                    if ans[v] == -1:
                        heapq.heappush(heap,(t+d,v,False))
            else:
                received[node]+=1
                if received[node]>=requiredSignals[node]:
                    heapq.heappush(heap,(t,node,True))
        return ans
