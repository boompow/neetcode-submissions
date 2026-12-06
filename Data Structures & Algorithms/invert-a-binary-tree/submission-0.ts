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
     * @return {TreeNode}
     */
    invertTree(root: TreeNode | null): TreeNode | null {
        if(!root || root.val === null) return null

        const leftChild: TreeNode | null = root.left
        const rightChild: TreeNode | null = root.right

        root.left = this.invertTree(rightChild)
        root.right = this.invertTree(leftChild)

        return root
    }
}
