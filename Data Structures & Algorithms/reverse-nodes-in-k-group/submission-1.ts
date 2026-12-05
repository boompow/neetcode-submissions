/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val
 *         this.next = next
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} k
     * @return {ListNode}
     */
    reverseKGroup(head: ListNode | null, k: number): ListNode | null {
        if (!head || k <= 1) return head

        const dummy: ListNode | null = new ListNode(0, head)
        let lastGroupTailNode: ListNode = dummy
        let currNode: ListNode | null = head
        let count = 1

        while (currNode) {
            const nextNode: ListNode | null = currNode.next

            if (count % k === 0) {
                const subListHead: ListNode = lastGroupTailNode.next!
                let prev: ListNode | null = nextNode
                let curr: ListNode | null = subListHead

                for (let i = 0; i < k; i++) {
                    const temp: ListNode | null = curr!.next
                    curr!.next = prev
                    prev = curr
                    curr = temp
                }

                lastGroupTailNode.next = prev
                lastGroupTailNode = subListHead
            }

            currNode = nextNode
            count++
        }

        return dummy.next
    }

}
