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
     * @param {number} k
     * @return {ListNode}
     */
   reverseKGroup(head: ListNode | null, k: number): ListNode | null {
        if (!head || k <= 1) return head;

        let count: number = 1;
        let prevGroupTail: ListNode | null = null;
        let curr: ListNode | null = head;
        let newHead: ListNode | null = head;

        const subListHashTable: Map<number, ListNode> = new Map();

        while (curr) {
            subListHashTable.set(count, curr);
            const nextNode: ListNode | null = curr.next;

            if (count % k === 0) {
                const startIndex: number = count - k + 1;
                const newGroupTail: ListNode = subListHashTable.get(startIndex)!;

                let next: ListNode | null = nextNode;
                let index: number = startIndex;

                while (index <= count) {
                    const node: ListNode = subListHashTable.get(index)!;
                    subListHashTable.delete(index);
                    node.next = next;
                    next = node;

                    if (index === count) {
                        if (prevGroupTail) {
                            prevGroupTail.next = node;
                        }
                        if (count === k) {
                            newHead = node;
                        }
                    }

                    index++;
                }

                prevGroupTail = newGroupTail;
            }

            count++;
            curr = nextNode;
        }

        return newHead;
    }
}
