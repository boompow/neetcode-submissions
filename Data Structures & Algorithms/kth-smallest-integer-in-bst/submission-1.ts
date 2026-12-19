/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root: TreeNode | null, k: number): number {
        // algorithm to flatten the binary tree in to a flat line from the left most to the right most nodes
       function dfs(node: TreeNode | null){
        if(!node) return []

        let left: number[] = dfs(node.left)
        let right: number[] = dfs(node.right)

        return [...left, node.val, ...right]
       }

       const arr: number[] = dfs(root)

       return arr[k-1]
    }
}
