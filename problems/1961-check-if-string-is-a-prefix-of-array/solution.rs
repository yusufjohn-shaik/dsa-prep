impl Solution {
    pub fn is_prefix_string(s: String, words: Vec<String>) -> bool {
        let mut a = String::new();
        for w in words {
            a.push_str(&w);
            if a == s {
                return true;
            }
            if a.len() > s.len() {
                return false;
            }
        }
        false
    }
}
