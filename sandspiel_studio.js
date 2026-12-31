// Intercept next post and modify the metadata to make it unpaused
const originalfetch = window.fetch;

window.fetch = async function (input, options = {}) {
    modifyNextQuery = () => {
        if (!confirm("Modify next request?")) {
            window.fetch = originalfetch; // reset
        }
    }
    const request = new Request(input, options);
    if (!confirm(`Modify request to "${request.url}"?`)) {
        modifyNextQuery();
        return originalfetch.call(window, request);
    }

    let body = await request.clone().json();
    let metadata = JSON.parse(body.metadata);
    metadata.paused = false;
    body.metadata = JSON.stringify(metadata);
    const newreq = new Request(request, {
        body: JSON.stringify(body)
    });

    modifyNextQuery();

    return originalfetch.call(window, newreq);
}
/*
javascript:const __of = window.fetch;window.fetch = async function(i,o={}){m=()=>{if(!confirm("Modify next request?")){window.fetch=__of}};const r=new Request(i,o);if (!confirm(`Modify request to "${r.url}"?`)){m();return __of.call(window,r)}let b=await r.clone().json();let d=JSON.parse(b.metadata);d.paused=!1;b.metadata=JSON.stringify(d);m();return __of.call(window,new Request(r,{body:JSON.stringify(b)}))}
*/