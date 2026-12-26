class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const map = new Map()
        for (let i = 0; i < nums.length; i++) {
            const comp = target - nums[i]
            if (map.get(comp) !== undefined) return [i, map.get(comp)]
            map.set(nums[i], i)
        }

        return [-1, -1]
    }
}
