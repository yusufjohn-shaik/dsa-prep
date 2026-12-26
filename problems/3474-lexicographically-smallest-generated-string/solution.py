class Solution:
    def generateString(self, str1: str, str2: str) -> str:
        n, m = len(str1), len(str2)
        L = n + m - 1
        
        word = ['?'] * L
        locked = [False] * L
        
        # Step 1: Apply 'T' constraints
        for i in range(n):
            if str1[i] == 'T':
                for j in range(m):
                    if word[i + j] == '?' or word[i + j] == str2[j]:
                        word[i + j] = str2[j]
                        locked[i + j] = True
                    else:
                        return ""
        
        # Step 2: Fill remaining with 'a'
        for i in range(L):
            if word[i] == '?':
                word[i] = 'a'
        
        # Step 3: Fix 'F' constraints
        for i in range(n):
            if str1[i] == 'F':
                # Check if equal
                match = True
                for j in range(m):
                    if word[i + j] != str2[j]:
                        match = False
                        break
                
                if match:
                    changed = False
                    
                    # Try to break it
                    for j in range(m - 1, -1, -1):
                        pos = i + j
                        
                        if locked[pos]:
                            continue
                        
                        # Try smallest different char
                        for c in range(26):
                            new_char = chr(ord('a') + c)
                            if new_char != str2[j]:
                                word[pos] = new_char
                                changed = True
                                break
                        
                        if changed:
                            break
                    
                    if not changed:
                        return ""
        
        return "".join(word)
