class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    private k: number
    private minHeap: any

    constructor(k: number, nums: number[]) {
        this.k = k
        this.minHeap = new MinPriorityQueue();

        for(let item of nums){
            this.minHeap.enqueue(item)
        }

        while(this.minHeap.size() > this.k){
            this.minHeap.dequeue()
        }
    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val: number): number {
        this.minHeap.enqueue(val)

        while(this.minHeap.size() > this.k){
            this.minHeap.dequeue()
        }

        return this.minHeap.front()
    }
}
