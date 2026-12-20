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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder: number[], inorder: number[]): TreeNode {
        const inorderHash: Map<number, number> = new Map()
      
        for(let i=0; i< inorder.length; i++){
            inorderHash.set(inorder[i], i)
        }

        let preIndex: number = 0

        function DFS(inLeft: number,inRight: number):TreeNode | null{
            if(inLeft > inRight) return null
            
            let root: number = preorder[preIndex++]
            const mid: number = inorderHash.get(root)

            let node: TreeNode = new TreeNode(root)
            node.left = DFS(inLeft, mid-1)
            node.right = DFS(mid+1, inRight)

            return node
        }

        return DFS(0, inorder.length -1)
    }
}
