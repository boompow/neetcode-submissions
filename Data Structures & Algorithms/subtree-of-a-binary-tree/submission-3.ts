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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
        if(!root) return false
        if(!subRoot) return true

        function isSameTree(p: TreeNode, q: TreeNode): boolean{
            if(!p && !q) return true
            if(!p || !q || (p.val !== q.val)) return false

            return (isSameTree(p.left, q.left) && isSameTree(p.right, q.right))
        }

        if(isSameTree(root, subRoot)) return true

        let left: boolean = this.isSubtree(root.left, subRoot)
        let right: boolean = this.isSubtree(root.right, subRoot)

        return left || right
    }
}
