// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head: Node | null): Node {
        if(head === null) return null

        const hashTable: Map<Node|null, Node|null> = new Map()
        hashTable.set(null, null)

        let curr: Node | null = head
        while(curr){
            hashTable.set(curr, new Node(curr.val))
            curr = curr.next
        }

        curr = head // reset the curr back to the head
        while(curr){
            let node: Node | null = hashTable.get(curr)

            node.next = hashTable.get(curr.next)
            node.random = hashTable.get(curr.random)

            curr = curr.next
        }

        return hashTable.get(head)

    }
}
