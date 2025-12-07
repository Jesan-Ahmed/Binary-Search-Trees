import { mergeSortAndRemoveDuplicate } from "./mergeSortAndRemoveDuplicate.js";

class Node{
    constructor(data, left = null, right = null){
        this.data = data;
        this.left = left;
        this.right= right;
    }
}

class Tree{
    constructor(arr){
        this.root = this.#buildTree(arr);
    }
    insert(value){
      this.root = this.#insertValue(this.root, value);
    }
    deleteItem(value){
      this.root = this.#getToPositionAndDel(this.root, value);
    }
    find(value){
      return this.#findNode(this.root, value);
    }
    levelOrderForEach(callback){
      if(typeof callback !== "function") throw new Error("No callback function found!");
      // this.#recursiveBsfForCallback([this.root], callback);
      this.#iterativeBsfForCallBack([this.root], callback);
    }
    inOrderForEach(callback){
      if(typeof callback !== "function") throw new Error("No callback function found!");
      this.#inOrderDfsForCallback(this.root, callback);
    }
    preOrderForEach(callback){
      if(typeof callback !== "function") throw new Error("No callback function found!");
      this.#preOrderDfsForCallBack(this.root, callback);
    }
    postOrderForEach(callback){
      if(typeof callback !== "function") throw new Error("No callback function found!");
      this.#postOrderDfsForCallBack(this.root, callback);
    }
    height(value){
      const node = this.find(value);
      if(node){
        return this.#getHeight(node);
      }
      return -1;
    }
    depth(value){
      return this.#getDepth(this.root, value);
    }
    isBalanced(){
      return this.#isBalancedRecursion(this.root) > 0;
    }
    rebalance(){
      const sortedArray = this.#bstToSortedArray(this.root, []);
      this.root = this.#buildTree(sortedArray);
    }
    #bstToSortedArray(rootNode, arr){
      if(rootNode === null) return arr;
      this.#bstToSortedArray(rootNode.left, arr);
      arr.push(rootNode.data);
      this.#bstToSortedArray(rootNode.right, arr);
      return arr;
    }
    #isBalancedRecursion(rootNode){
      if(rootNode === null) return 0;
      const leftHeight = this.#isBalancedRecursion(rootNode.left);
      const rightHeight = this.#isBalancedRecursion(rootNode.right);

      if(leftHeight === -1 || rightHeight === -1 || Math.abs(leftHeight - rightHeight) > 1) return -1;
      return Math.max(leftHeight, rightHeight) + 1;
    }
    #getDepth(rootNode, value, depth = 0){
      if(rootNode === null) return null;
      else if(rootNode.data === value) return depth;
      else if(value < rootNode.data) return this.#getDepth(rootNode.left, value, depth + 1);
      else if(value > rootNode.data) return this.#getDepth(rootNode.right, value, depth + 1);
    }
    #getHeight(rootNode){
      if(rootNode === null) return -1;

      const leftHeight = this.#getHeight(rootNode.left);
      const rightHeight = this.#getHeight(rootNode.right);

      return Math.max(leftHeight, rightHeight) + 1;
    }
    #postOrderDfsForCallBack(rootNode, callback){
      if(rootNode === null) return null;
      this.#postOrderDfsForCallBack(rootNode.left, callback);
      this.#postOrderDfsForCallBack(rootNode.right, callback);
      callback(rootNode);
    }
    #preOrderDfsForCallBack(rootNode, callback){
      if(rootNode === null) return null;
      callback(rootNode);
      this.#preOrderDfsForCallBack(rootNode.left, callback);
      this.#preOrderDfsForCallBack(rootNode.right, callback);
    }
    #inOrderDfsForCallback(rootNode, callback){
      if(rootNode === null) return null;
      this.#inOrderDfsForCallback(rootNode.left, callback);
      callback(rootNode);
      this.#inOrderDfsForCallback(rootNode.right, callback);
    }
    #iterativeBsfForCallBack(queue, callback){
      while(queue.length){
        const curr = queue.shift();
        callback(curr);
        if(curr.left) queue.push(curr.left);
        if(curr.right) queue.push(curr.right);
      }
    }
    #recursiveBsfForCallback(queue, callback){
      if(queue.length === 0) return null;

      const curr = queue.shift();
      callback(curr);
      if(curr.left) queue.push(curr.left);
      if(curr.right) queue.push(curr.right);
      
      return this.#recursiveBsfForCallback(queue, callback);
    }
    #findNode(rootNode, value){
      if(rootNode === null || rootNode.data === value) return rootNode;
      else if( value < rootNode.data) return this.#findNode(rootNode.left, value);
      else return this.#findNode(rootNode.right, value);
    }
    #getToPositionAndDel(rootNode, value){
      if(rootNode === null) return null;
      else if(rootNode.data > value) rootNode.left = this.#getToPositionAndDel(rootNode.left, value);
      else if(rootNode.data < value) rootNode.right = this.#getToPositionAndDel(rootNode.right, value);
      else{
        if(rootNode.left === null) return rootNode.right;
        else if(rootNode.right === null) return rootNode.left;
        const suc = this.#getSuccessor(rootNode);
        rootNode.data = suc.data;
        rootNode.right = this.#getToPositionAndDel(rootNode.right, suc.data);
      }
      return rootNode;
    }
    #getSuccessor(curr){
          curr = curr.right;
          while(curr.left !== null){
            curr = curr.left;
          }
          return curr;
        }
    #insertValue(rootNode, value){
        if(rootNode === null) return new Node(value);
        else if(rootNode.data > value) rootNode.left =  this.#insertValue(rootNode.left, value);
        else if(rootNode.data < value) rootNode.right = this.#insertValue(rootNode.right, value);
        return rootNode;
      }
    #buildTree(array){
        const arr = mergeSortAndRemoveDuplicate(array);
        let start = 0;
        let end = arr.length - 1;
        function balancedBST(startPoint, endPoint){
            if(startPoint > endPoint) return null;
            const midPoint = Math.floor((startPoint + endPoint)/2);
            const root = new Node(arr[midPoint]);
            root.left = balancedBST(startPoint, midPoint - 1);
            root.right = balancedBST(midPoint + 1, endPoint);
            return root
        }
        return  balancedBST(start, end);
    }
}

const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

prettyPrint(tree.root);

export { Tree };