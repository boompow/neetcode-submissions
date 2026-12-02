class CacheNode {
    val: number
    key: number
    next:CacheNode | null
    prev:CacheNode | null

     constructor(
        key = 0, 
        val = 0, 
        prev: CacheNode | null = null,
        next: CacheNode | null = null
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
    private hashTable: Map<number, CacheNode> = new Map()
    private capacity:number
    private head: CacheNode | null = null
    private tail: CacheNode | null = null

    constructor(capacity: number) {
        this.capacity = capacity
        this.head = new CacheNode()
        this.tail = new CacheNode()
        this.head.next = this.tail
        this.tail.prev = this.head
    }

    /**
     * @param {number} key
     * @return {number}
     */

    private unlink(node: CacheNode):void{
        const prev: CacheNode | null = node.prev
        const next: CacheNode | null = node.next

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
    private insert(node: CacheNode){
       const first: CacheNode | null = this.head.next
       node.prev = this.head
       node.next = this.head.next
       this.head.next = node

       if(first){
        first.prev = node
       }
    }

    // remove the least recently used node which is the prev node to the tail node
    private remove(): CacheNode | null{
        const lruNode: CacheNode | null = this.tail.prev

        if(!lruNode || lruNode === this.head) return null

        this.unlink(lruNode)
        return lruNode
    }

    get(key: number): number {
        const node: CacheNode | null = this.hashTable.get(key)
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
        const exists: CacheNode | null = this.hashTable.get(key)
        if(exists){
            exists.val = value
            this.unlink(exists)
            this.insert(exists)
            return
        }

        // new node
        const newNode: CacheNode = new CacheNode(key, value)
        this.hashTable.set(key, newNode)
        this.insert(newNode)

        if(this.hashTable.size > this.capacity){
            const evicted: CacheNode | null = this.remove()

            if(evicted){
                this.hashTable.delete(evicted.key)
            }
        }
    }
}
