// make all text editable
elements = document.getElementsByTagName("*");
for (const e of elements) {
    e.contentEditable = "true";
}
/*
javascript:l=document.getElementsByTagName("*");for(e of l)e.contentEditable="true";
*/
