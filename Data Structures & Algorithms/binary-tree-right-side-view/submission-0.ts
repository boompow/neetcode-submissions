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
        let queue: TreeNode[] = [root]
        let rightSideArr: number[] = []

        while(queue.length > 0){
            let newQueue: TreeNode[] = []
            let temp: TreeNode[] = queue
            let orderArr: number[] = []

            // simulate a queue
            let curr: number = 0

            while(curr < temp.length){
                let node: TreeNode = temp[curr]
                
                if(node){
                    orderArr.push(node.val)

                    if(node.left){
                        newQueue.push(node.left)
                    }

                    if(node.right){
                        newQueue.push(node.right)
                    }


                }

                curr ++
            }

            queue = newQueue
            if(orderArr.length > 0){
                rightSideArr.push(orderArr[orderArr.length - 1])
            }
        }

        return rightSideArr
    }
}
