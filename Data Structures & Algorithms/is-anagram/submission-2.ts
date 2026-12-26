class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false
        const map1 = new Map()
        const map2 = new Map()
        for (const c of s) {
            if (!map1.get(c)) map1.set(c, 1)
            else map1.set(c, map1.get(c) + 1)
        }

        for (const c of t) {
            if (!map2.get(c)) map2.set(c, 1)
            else map2.set(c, map2.get(c) + 1)
        }

        for (const [k, v] of map1) {
            if (map2.get(k) !== v) return false
        }

        return true
    }
}
