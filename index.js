function counter(){
    let count=0
    return{
        increment:function(){
            count++
            return count
        },
        decrement:function(){
            count--
            return count
        },
        getcount:function(){
            return count
        }
    }

}

let Counter  = counter()

console.log(Counter.increment())
console.log(Counter.increment())
console.log(Counter.decrement())
console.log(Counter.increment())
console.log(Counter.getcount())