function askAZ() {
  let q = document.getElementById("question").value;
  let ans = document.getElementById("answer");

  if(q.trim()==""){
    ans.innerHTML="Please enter a question.";
    return;
  }

  ans.innerHTML="🤖 AZ is thinking...";

  setTimeout(()=>{
    ans.innerHTML="You asked: <b>"+q+"</b><br><br>This is the first version of AZ. Soon it will use real AI.";
  },1000);
}