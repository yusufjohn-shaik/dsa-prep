class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0]*n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a, b):
        pa, pb = self.find(a), self.find(b)
        if pa == pb:
            return False
        if self.rank[pa] < self.rank[pb]:
            self.parent[pa] = pb
        elif self.rank[pb] < self.rank[pa]:
            self.parent[pb] = pa
        else:
            self.parent[pb] = pa
            self.rank[pa] += 1
        return True


class Solution:
    def maxStability(self, n: int, edges, k: int) -> int:

        def can(mid):
            dsu = DSU(n)
            upgrades = 0
            used = 0

            optional = []

            for u,v,s,m in edges:
                if m == 1:
                    if s < mid:
                        return False
                    if not dsu.union(u,v):
                        return False
                    used += 1
                else:
                    optional.append((u,v,s))

            no_upgrade = []
            need_upgrade = []

            for u,v,s in optional:
                if s >= mid:
                    no_upgrade.append((u,v))
                elif 2*s >= mid:
                    need_upgrade.append((u,v))
            
            for u,v in no_upgrade:
                if dsu.union(u,v):
                    used += 1
            
            for u,v in need_upgrade:
                if upgrades == k:
                    break
                if dsu.union(u,v):
                    upgrades += 1
                    used += 1

            return used == n-1

        lo, hi = 0, 2*10**5
        ans = -1

        while lo <= hi:
            mid = (lo+hi)//2
            if can(mid):
                ans = mid
                lo = mid+1
            else:
                hi = mid-1

        return ans
