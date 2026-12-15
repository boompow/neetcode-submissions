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
     * @return {number[][]}
     */
    levelOrder(root: TreeNode | null): number[][] {
        let stack: TreeNode[] = [root]
        let levelOrderArray: number[][] = []

        while(stack.length > 0){
            let newStack: TreeNode[] = []
            let temp: TreeNode[] = stack
            let orderArr: number[] = []

            // simulate a queue
            let curr: number = 0

            while(curr < temp.length){
                let node: TreeNode = temp[curr]
                
                if(node){
                    orderArr.push(node.val)

                    if(node.left){
                        newStack.push(node.left)
                    }

                    if(node.right){
                        newStack.push(node.right)
                    }


                }

                curr ++
            }

            stack = newStack
            if(orderArr.length > 0){
                levelOrderArray.push(orderArr)
            }
        }

        return levelOrderArray
    }
}
