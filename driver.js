import { Tree } from "./binary-search-trees.js";

const arr = randomNumArrGen();
const tree = new Tree(arr);
console.log(tree.isBalanced());

console.log("level");
tree.levelOrderForEach((node)=> console.log(node.data));

console.log("pre");
tree.preOrderForEach((node)=> console.log(node.data));

console.log("inorder");
tree.inOrderForEach((node)=> console.log(node.data));

console.log("post");
tree.postOrderForEach((node)=> console.log(node.data));

tree.insert(130);
tree.insert(111);
tree.insert(120);
tree.insert(135);
tree.insert(140);
console.log(tree.isBalanced());
tree.rebalance();
console.log(tree.isBalanced());


console.log("level");
tree.levelOrderForEach((node)=> console.log(node.data));

console.log("pre");
tree.preOrderForEach((node)=> console.log(node.data));

console.log("inorder");
tree.inOrderForEach((node)=> console.log(node.data));

console.log("post");
tree.postOrderForEach((node)=> console.log(node.data));


function randomNumArrGen(){
    const arr = [];
    for(let i = 0; i < 10; i++){
        arr.push(Math.floor(Math.random() * 100));
    }
    return arr;
}