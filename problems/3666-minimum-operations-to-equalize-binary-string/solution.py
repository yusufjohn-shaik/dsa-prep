from collections import deque
from sortedcontainers import SortedList
import math

class Solution:
    def minOperations(self, s: str, k: int) -> int:
        n = len(s)
        m = s.count('0')   # initial number of zeros
        
        # Distance array
        dist = [math.inf] * (n + 1)
        
        # Two sets: even states and odd states (unvisited)
        nodeSets = [
            SortedList(range(0, n + 1, 2)),  # even zero counts
            SortedList(range(1, n + 1, 2)),  # odd zero counts
        ]
        
        # BFS initialization
        q = deque([m])
        dist[m] = 0
        nodeSets[m % 2].remove(m)
        
        while q:
            cur = q.popleft()
            
            # Compute valid c range
            c1 = max(k - n + cur, 0)
            c2 = min(cur, k)
            
            # Compute reachable zero-count interval
            lnode = cur + k - 2 * c2
            rnode = cur + k - 2 * c1
            
            # All reachable states have same parity
            nodeSet = nodeSets[lnode % 2]
            
            idx = nodeSet.bisect_left(lnode)
            
            # Visit all states in [lnode, rnode]
            while idx < len(nodeSet) and nodeSet[idx] <= rnode:
                nxt = nodeSet[idx]
                dist[nxt] = dist[cur] + 1
                q.append(nxt)
                nodeSet.pop(idx)  # remove visited
        
        return -1 if dist[0] == math.inf else dist[0]
