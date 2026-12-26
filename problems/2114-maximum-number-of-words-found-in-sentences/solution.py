class Solution:
    def mostWordsFound(self, sentences: List[str]) -> int:
        a = []
        for i in range(len(sentences)):
            word_count = len(sentences[i].split())
            a.append(word_count)    
        return max(a)
