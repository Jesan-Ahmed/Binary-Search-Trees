function mergeSortAndRemoveDuplicate(arr, startPoint = 0, endPoint = arr.length - 1){
    if(startPoint === endPoint) return [arr[startPoint]]; 
    const mid = Math.floor((startPoint + endPoint)/ 2);
    const left = mergeSortAndRemoveDuplicate(arr, startPoint, mid);
    const right = mergeSortAndRemoveDuplicate(arr, mid + 1, endPoint);

    let leftPointer = 0;
    let rightPointer = 0;
    const tempArr = [];
    while(leftPointer < left.length && rightPointer < right.length){
        if(left[leftPointer] < right[rightPointer]){
            tempArr.push(left[leftPointer]);
            leftPointer++;
        }
        else if(left[leftPointer] > right[rightPointer]){
            tempArr.push(right[rightPointer]);
            rightPointer++;
        }
        else{
            tempArr.push(left[leftPointer]);
            leftPointer++;
            rightPointer++;
        }
    }
    if(leftPointer >= left.length){
        for(let i = rightPointer; i < right.length ; i++){
            tempArr.push(right[i]);
        }
    }
    else if(rightPointer >= right.length){
        for(let i = leftPointer; i < left.length; i++){
            tempArr.push(left[i]);
        }
    }
    return tempArr;
}

console.log(mergeSortAndRemoveDuplicate([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]));
export { mergeSortAndRemoveDuplicate };

