const client = io('http://localhost:3000',{
    auth:{authzorization:localStorage.getItem("token" )}
})

client.emit('sayHi',{name:'malek'},(res)=>{
    console.log(res);
    
})
client.on('connect',()=>{
    console.log('connection succeflly✨');
    
})

client.on('sayHi',(data)=>{
    console.log({data});
    
})

client.on('custom_error',(error)=>{
    console.log(error);
    
})
client.on('connect_error',(error)=>{
    console.log(error);
    
})