class ListNode {
    val: number
    key: number
    next:ListNode | null
    prev:ListNode | null

     constructor(
        key = 0, 
        val = 0, 
        prev: ListNode | null = null,
        next: ListNode | null = null
        ) {
            this.val = val;
            this.key = key;
            this.next = next;
            this.prev = prev;
 }
}

class LRUCache {
    /**
     * @param {number} capacity
     */
    private hashTable: Map<number, ListNode> = new Map()
    private capacity:number
    private head: ListNode | null = null
    private tail: ListNode | null = null

    constructor(capacity: number) {
        this.capacity = capacity
        this.head = new ListNode()
        this.tail = new ListNode()
        this.head.next = this.tail
        this.tail.prev = this.head
    }

    /**
     * @param {number} key
     * @return {number}
     */

    private unlink(node: ListNode):void{
        const prev: ListNode | null = node.prev
        const next: ListNode | null = node.next

        if(prev){
            prev.next = next
        }

        if(next){
            next.prev = prev
        }

        node.prev = null
        node.next = null
    }


    // the most recently used node will be next to the head node
    private insert(node: ListNode){
       const first: ListNode | null = this.head.next
       node.prev = this.head
       node.next = this.head.next
       this.head.next = node

       if(first){
        first.prev = node
       }
    }

    // remove the least recently used node which is the prev node to the tail node
    private remove(): ListNode | null{
        const lruNode: ListNode | null = this.tail.prev

        if(!lruNode || lruNode === this.head) return null

        this.unlink(lruNode)
        return lruNode
    }

    get(key: number): number {
        const node: ListNode | null = this.hashTable.get(key)
        if(node){
            this.unlink(node)
            this.insert(node)

            return node.val
        }
        return -1

    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key: number, value: number): void {
        if(this.capacity === 0) return

        // if the node already exist update the value and recency
        const exists: ListNode | null = this.hashTable.get(key)
        if(exists){
            exists.val = value
            this.unlink(exists)
            this.insert(exists)
            return
        }

        // new node
        const newNode: ListNode = new ListNode(key, value)
        this.hashTable.set(key, newNode)
        this.insert(newNode)

        if(this.hashTable.size > this.capacity){
            const evicted: ListNode | null = this.remove()

            if(evicted){
                this.hashTable.delete(evicted.key)
            }
        }
    }
}
