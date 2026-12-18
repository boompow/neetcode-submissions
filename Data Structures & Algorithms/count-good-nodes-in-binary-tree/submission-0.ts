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
     * @return {number}
     */
    goodNodes(root: TreeNode | null): number {
        function dfs(node:TreeNode | null, max:number): number{
            if(!node) return 0

            let result: number = node.val >= max? 1 : 0
            max = Math.max(node.val, max)

            result += dfs(node.left, max)
            result += dfs(node.right, max)

            return result
        }

        return dfs(root, root.val)
    }
}
