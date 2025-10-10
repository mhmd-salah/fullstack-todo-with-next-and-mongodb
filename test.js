

function sayHi(name,callback){
  console.log(name)
  callback()
}


sayHi( "georgina" ,  function(){console.log("this run after log name")}  )