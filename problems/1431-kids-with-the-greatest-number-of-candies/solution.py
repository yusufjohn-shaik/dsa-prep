class Solution:
    def kidsWithCandies(self, candies: List[int], extraCandies: int) -> List[bool]:
        max_candies = max(candies)
        bool_arr = []
        for i in range(len(candies)):
            if candies[i] + extraCandies >= max_candies:
                bool_arr.append(True)
            else:
                bool_arr.append(False)
        
        return bool_arr
