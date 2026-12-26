class Solution:
    def passwordStrength(self, password: str) -> int:
        count=0
        dc=set(password)
        for ch in dc:
            if ch.isalpha():
                if ch.islower():
                    count+=1
                else:
                    count+=2
            elif ch.isdigit():
                count+=3
            elif ch in '!#@$':
                count+=5
        return count
