/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */
class Solution {
    /**
     * @param {ListNode} head
     * @param {number} left
     * @param {number} right
     * @return {ListNode}
     */
    reverseBetween(
        head: ListNode,
        left: number,
        right: number,
    ): ListNode {
        let leftNode: ListNode | null = null
        let leftPrevNode: ListNode | null = null

        let prevNode: ListNode | null = null
        let currentNode: ListNode | null = head

        let index: number = 1

        while(currentNode){
            if(index === left){
                leftNode = currentNode
                leftPrevNode = prevNode
            }else if(index > left && index <= right){
                if(index === right){
                    if(leftPrevNode){
                        leftPrevNode.next = currentNode
                    }else{
                        // it means there is no node before the left node so the head needs to be updated to the right node
                        head = currentNode
                    }

                    leftNode.next = currentNode.next
                }

                index++
                const temp: ListNode | null = currentNode.next
                currentNode.next = prevNode
                prevNode = currentNode
                currentNode = temp
                continue
            }

            index++
            prevNode = currentNode
            currentNode = currentNode.next
        }

        return head
    }
}
