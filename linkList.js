class Node {
  constructor(value = null, nextNode = null){
    this.value = value;
    this.nextNode = nextNode;
  }

}

export class LinkedList {
  constructor(head = null){
    this.head = null;
  };

  append(value){
    if(!this.head){
      this.head = new Node(value);
      return this;
    }

    let tail = this.getTail();
    tail.nextNode= new Node(value);
    return tail;

  };

  prepend(value){
    if(!this.head) {
      this.head = new Node(value);
      return this;
    }
    const prevHead = this.head;
    this.head = new Node(value, prevHead);
  };

  size(){
    let nodeCount = 0;
    let counter = this.head;
    while(counter !== null){
      nodeCount++
      counter = counter.nextNode;
    }
    return counter; 
  };

  getHead(){
    return this.head;
  };

  getTail(){
    if(!this.head) return null;
    let tail = this.head;
    while(tail.nextNode !== null){
      tail = tail.nextNode;
    }
    return tail;
  };

  at(index){
    if(!this.head) return null;
    let counter = this.head;
    let i = 0;
    while(counter !== null && i < index){
      counter = counter.nextNode;
      i++;
    }
    return counter;
  };

  pop(){
    if(!this.head) return null;
    
    if(!this.head.nextNode){
      this.head = null;
      return;
    }

    let pointerBeforeTail = this.at(this.size() - 2);
    pointerBeforeTail.nextNode = null;
    return this.head;
  };

  contains(value){
   if(!this.head) return null;
   let counter = this.head;
   while(counter !== null){
    if(value === counter.value){
      return true;
    }
    counter = counter.nextNode;
   }
   return false;
  };

  find(value){
    if(!this.head) return null;
    let index = 0;
    let counter = this.head;
    while(counter !==null){
      index++;
      if(value === counter.value){
        return index;
      }
      counter = counter.nextNode;
    }
    return null;

  };

  toString(){
    if(!this.head) return null;
    let output = "";
    let counter = this.head;
    while(counter.nextNode !== null){
      output = `${output} ( ${counter.value} ) ->`;
      counter = counter.nextNode;
    }
    return `${output} ( ${counter.value} ) -> null`;
  };

  insertAt(value, index){
    if(index < 0 || index > this.size()){
      console.error("Index out of bounds");
      return null;
    }
    if(index === 0){
      this.prepend(value);
      return this;
    }
    
    const newNode = new Node(value);
    let prevNode = this.at(index - 1);

    if(prevNode){
      newNode.nextNode= prevNode.nextNode;
      prevNode.nextNode = newNode;
      return this;
    } else {
      console.error("Previous node not found. Check index.");
      return null;
    }
    

  };

  removeAt(index){
    if(index < 0 ||  index >= this.size()){
      console.error("Index out of bounds");
      return null;
    } 
    
    if(index === 0){
      const  removedNode = this.head;
      this.head = this.head.nextNode;
      return removedNode;
    } 
    
    let previousNode = this.at(index - 1);
    const removedNode = previousNode.nextNode;
    previousNode.nextNode = removedNode.nextNode;
    return removedNode;

  };


}