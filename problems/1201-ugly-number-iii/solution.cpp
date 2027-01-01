class Solution 
{
public:
    int nthUglyNumber(int n, int a, int b, int c) 
    {
        long long ab = lcm((long long)a, (long long)b);
        long long bc = lcm((long long)b, (long long)c);
        long long ac = lcm((long long)a, (long long)c);
        long long abc = lcm(ab, (long long)c);
        long long left = 1;
        long long right = (long long)min({a, b, c}) * n;
        while (left < right) 
        {
            long long mid = left + (right - left) / 2;
            long long count = mid / a + mid / b + mid / c
                            - mid / ab - mid / bc - mid / ac
                            + mid / abc;
            if (count < n) 
            {
                left = mid + 1;
            }
            else 
            {
                right = mid;
            }
        }
        return left;
    }
};
