document.getElementById("myForm").addEventListener("submit", function(e){
    e.preventDefault();
    
    
    
    let Name= document.getElementById("Name").value.trim();
    let Email= document.getElementById("Email").value.trim();
    let message= document.getElementById("message").value.trim(); 
    
    if(Name==="" || Email === "" || message===""){
        alert("please, fill up the all file ")
        return;
    }
    alert("successfull done")
});



function UpdateTime(){
    const now = new Date;
    document.getElementById("clock").innerHTML = now.toLocaleTimeString()

}

UpdateTime();

setInterval(UpdateTime,1000)


