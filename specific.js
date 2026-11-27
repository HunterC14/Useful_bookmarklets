// musescore
// open the current page in a new tab
let img = document.getElementsByClassName("Q05uP")[0];
open(img.src, "_blank");
/*
javascript:window.tmpimg=document.getElementsByClassName("Q05uP")[0];open(tmpimg.src,"_blank");
*/

// instagram
// hide "Log in or Sign up" popup and overlay
[...document.getElementsByClassName("x1n2onr6 xzkaem6")].forEach((e) => {e.hidden = true});
/*
javascript:[...document.getElementsByClassName("x1n2onr6 xzkaem6")].forEach((e)=>{e.hidden=true});
*/

// pinterest
// hide sign in popup and overlay and re-enable scrolling
document.querySelector("div[data-test-id=fullPageSignupModal]").hidden = true;
document.body.style.setProperty("overflow","auto","important");
document.documentElement.style.setProperty("overflow","auto","important");
/*
javascript:document.querySelector("div[data-test-id=fullPageSignupModal]").hidden=true;document.body.style.setProperty("overflow","auto","important");document.documentElement.style.setProperty("overflow","auto","important");
*/