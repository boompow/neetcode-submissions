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
     * @param {ListNode[]} lists
     * @return {ListNode}
     */

    // merge 2 Linked Lists
    mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode{
        if(!list1){
            return list2
        }
        
        if(!list2){
            return list1
        }

        if(list1.val <= list2.val){
            list1.next = this.mergeTwoLists(list1.next, list2)
            return list1
        }else{
            list2.next = this.mergeTwoLists(list1, list2.next)
            return list2
        }
    }

    mergeKLists(lists: ListNode[]): ListNode | null{
        if(lists.length === 0 || !lists) return null

        let interval: number = 1
        while(interval < lists.length){
            for(let i=0; i + interval < lists.length; i += 2*interval){
                lists[i] = this.mergeTwoLists(lists[i], lists[i + interval])
            }

            interval *= 2
        }

        return lists[0]
    }
}
