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
    maxPathSum(root: TreeNode | null): number {
        if(!root) return 0
        
        let globalMax: number = -Infinity

        function DFS(node:TreeNode | null):number{
            if(!node) return 0

            let leftMax: number = DFS(node.left)
            leftMax = Math.max(leftMax, 0)

            let rightMax: number = DFS(node.right)
            rightMax = Math.max(rightMax, 0)

            let localMax:number = node.val + rightMax + leftMax
            globalMax = Math.max(globalMax, localMax)


            // now the node needs to send a path to its parent so choose the max of the left and right
            return node.val + Math.max(leftMax, rightMax)
        }

        DFS(root)

        return globalMax
    }
}
