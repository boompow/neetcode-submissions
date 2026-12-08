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
    diameterOfBinaryTree(root: TreeNode | null): number {
        let diameter: number = 0

        function DFS(root:TreeNode | null):number{
            if(!root) return 0

            let left: number = DFS(root.left)
            let right: number = DFS(root.right)

            diameter = Math.max(diameter, (left+right))

            return Math.max(left, right) + 1
        }

        DFS(root)

        return diameter
    }
}
