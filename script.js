function showSignup(){document.getElementById('loginBox').style.display='none';document.getElementById('signupBox').style.display='block'}
function showLogin(){document.getElementById('signupBox').style.display='none';document.getElementById('loginBox').style.display='block'}
function signup(){
  let n=document.getElementById('sname').value;
  let m=document.getElementById('smobile').value;
  let p=document.getElementById('spass').value;
  if(!n||!m||!p){alert('Fill all fields');return}
  localStorage.setItem('hoh_name',n);
  localStorage.setItem('hoh_mobile',m);
  localStorage.setItem('hoh_pass',p);
  alert('Account Created! Now Login'); showLogin();
}
function login(){
  let m=document.getElementById('mobile').value;
  let p=document.getElementById('pass').value;
  if(m===localStorage.getItem('hoh_mobile') && p===localStorage.getItem('hoh_pass')){
    document.getElementById('loginBox').style.display='none';
    document.getElementById('dashBox').style.display='block';
    document.getElementById('dName').innerText=localStorage.getItem('hoh_name');
  } else {alert('Wrong Mobile or Password. Sign Up first!')}
}
function logout(){location.reload()}