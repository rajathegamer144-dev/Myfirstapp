function openLogin(){document.getElementById('loginModal').style.display='flex'}
function closeLogin(){document.getElementById('loginModal').style.display='none'}
function openSignup(){closeLogin();document.getElementById('signupModal').style.display='flex'}
function closeSignup(){document.getElementById('signupModal').style.display='none'}
function doSignup(){
  let n=document.getElementById('sname').value;
  let m=document.getElementById('smobile').value;
  let c=document.getElementById('scollege').value;
  let p=document.getElementById('spass').value;
  if(!n||!m||!p){alert('Fill Name, Mobile, Password');return}
  localStorage.setItem('hoh_name',n);localStorage.setItem('hoh_mobile',m);localStorage.setItem('hoh_college',c);localStorage.setItem('hoh_pass',p);
  alert('Account Created! Now Login');closeSignup();openLogin();
}
function doLogin(){
  let role=document.getElementById('role').value;
  let m=document.getElementById('mobile').value;
  let p=document.getElementById('pass').value;
  if(role==='student' && ((m==='9999999999'&&p==='1234')||(m===localStorage.getItem('hoh_mobile')&&p===localStorage.getItem('hoh_pass')&&m!==''))){
    closeLogin();
    document.getElementById('dashboard').style.display='block';
    document.getElementById('dashboard').scrollIntoView();
    if(m!=='9999999999'){document.getElementById('dName').innerText=localStorage.getItem('hoh_name');document.getElementById('dCourse').innerText=localStorage.getItem('hoh_college')||'SRI DATTA INSTITUTE';}
    alert('Welcome Student ✅');
    return;
  }
  if(role==='admin' && m==='8888888888'&&p==='1234'){
    closeLogin();document.getElementById('dashboard').style.display='block';document.getElementById('dashboard').scrollIntoView();
    document.getElementById('dName').innerText='Admin - Manager';document.getElementById('dCourse').innerText='HOH Admin Dashboard - Total Students: 3 - Rajkumar, Priya, Arjun';
    alert('Welcome Admin ✅');return;
  }
  alert('Wrong! Student: 9999999999/1234 Admin: 8888888888/1234');
}
function adminLogin(){alert('Admin Demo: 8888888888 / 1234 - Use Login button');openLogin();}
function logout(){location.reload()}