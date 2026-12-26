class Solution:
    def hasAllCodes(self, s: str, k: int) -> bool:
        n = len(s)

        # Impossible case (very important optimization)
        if k > n:
            return False
        
        # need 2^k different binary codes
        if (1 << k) > (n - k + 1):
            return False

        seen = [False] * (1 << k)

        mask = (1 << k) - 1
        hash_val = 0
        found = 0

        for i in range(n):
            # add current bit into rolling window
            hash_val = ((hash_val << 1) & mask) | int(s[i])

            # start counting once window size = k
            if i >= k - 1:
                if not seen[hash_val]:
                    seen[hash_val] = True
                    found += 1

                    # all codes found
                    if found == (1 << k):
                        return True

        return False
