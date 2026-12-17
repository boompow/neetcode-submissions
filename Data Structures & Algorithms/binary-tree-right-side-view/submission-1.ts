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
     * @return {number[]}
     */
    rightSideView(root: TreeNode | null): number[] {
        let rightSideArr: number[] = []
        let queue: (TreeNode|null)[] = [root]

        while(queue.length > 0){
            let rightNode: TreeNode | null = null
            let len: number = queue.length

            for(let i=0; i<len; i++){
                const curr: TreeNode | null = queue.shift()

                if(curr){
                    rightNode = curr
                    queue.push(curr.left)
                    queue.push(curr.right)
                }
            }

            if(rightNode){
                rightSideArr.push(rightNode.val)
            }
        }

        return rightSideArr
    }
}
