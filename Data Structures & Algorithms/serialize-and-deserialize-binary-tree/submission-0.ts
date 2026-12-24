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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root: TreeNode | null): string {
        let output: string[] = []

        function DFS(node: TreeNode | null){
            if(!node){
                output.push("N")
                return
            }

            output.push(String(node.val))
            DFS(node.left)
            DFS(node.right)
        }
        DFS(root)

        return output.join(",")
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data: string): TreeNode {
        let input: string[] = data.split(",")
        let pointer: number = 0

        function DFS(){
            if(input[pointer] === "N"){
                pointer ++
                return null
            }

            let node: TreeNode = new TreeNode(Number(input[pointer]))
            pointer++

            node.left = DFS()
            node.right = DFS()

            return node
        }

        return DFS()
    }
}
